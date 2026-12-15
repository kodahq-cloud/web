package main

import (
	"log"
	"net/http"
	"net/http/httputil"
	"net/url"
	"os"
	"strings"
	"time"
)

type Config struct {
	ListenAddr      string
	NextUpstreamURL string
	APIUpstreamURL  string
}

func loadConfig() Config {
	return Config{
		ListenAddr:      envOrDefault("ROUTER_ADDR", ":8080"),
		NextUpstreamURL: envOrDefault("NEXT_UPSTREAM_URL", "http://127.0.0.1:3000"),
		APIUpstreamURL:  envOrDefault("API_UPSTREAM_URL", "https://api.kodahq.cloud"),
	}
}

func envOrDefault(key, fallback string) string {
	if v := strings.TrimSpace(os.Getenv(key)); v != "" {
		return v
	}
	return fallback
}

func newReverseProxy(target *url.URL, stripPrefix string) *httputil.ReverseProxy {
	proxy := httputil.NewSingleHostReverseProxy(target)
	// Flush immediately so SSE / streaming responses pass through without buffering.
	proxy.FlushInterval = -1

	originalDirector := proxy.Director
	proxy.Director = func(req *http.Request) {
		originalDirector(req)
		if stripPrefix != "" {
			req.URL.Path = strings.TrimPrefix(req.URL.Path, stripPrefix)
			if req.URL.Path == "" {
				req.URL.Path = "/"
			}
			if req.URL.RawPath != "" {
				req.URL.RawPath = strings.TrimPrefix(req.URL.RawPath, stripPrefix)
				if req.URL.RawPath == "" {
					req.URL.RawPath = "/"
				}
			}
		}
		origHost := req.Host
		req.Host = target.Host
		if origHost != "" {
			req.Header.Set("X-Forwarded-Host", origHost)
		}
	}

	proxy.ErrorHandler = func(w http.ResponseWriter, r *http.Request, err error) {
		log.Printf("upstream error (%s %s): %v", r.Method, r.URL.Path, err)
		http.Error(w, "Bad Gateway", http.StatusBadGateway)
	}

	return proxy
}

func NewRouterHandler(nextTarget, apiTarget *url.URL) http.Handler {
	nextProxy := newReverseProxy(nextTarget, "")
	apiProxy := newReverseProxy(apiTarget, "/api")

	mux := http.NewServeMux()
	mux.HandleFunc("/health", func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusOK)
		_, _ = w.Write([]byte(`{"status":"OK"}`))
	})

	mux.HandleFunc("/api/", func(w http.ResponseWriter, r *http.Request) {
		apiProxy.ServeHTTP(w, r)
	})

	mux.HandleFunc("/", func(w http.ResponseWriter, r *http.Request) {
		nextProxy.ServeHTTP(w, r)
	})

	return mux
}

func main() {
	cfg := loadConfig()

	nextURL, err := url.Parse(cfg.NextUpstreamURL)
	if err != nil {
		log.Fatalf("invalid NEXT_UPSTREAM_URL %q: %v", cfg.NextUpstreamURL, err)
	}
	apiURL, err := url.Parse(cfg.APIUpstreamURL)
	if err != nil {
		log.Fatalf("invalid API_UPSTREAM_URL %q: %v", cfg.APIUpstreamURL, err)
	}

	srv := &http.Server{
		Addr:              cfg.ListenAddr,
		Handler:           NewRouterHandler(nextURL, apiURL),
		ReadHeaderTimeout: 10 * time.Second,
		IdleTimeout:       60 * time.Second,
	}

	log.Printf("koda-web router listening on %s (next=%s, api=%s)", cfg.ListenAddr, nextURL, apiURL)
	if err := srv.ListenAndServe(); err != nil && err != http.ErrServerClosed {
		log.Fatalf("router server error: %v", err)
	}
}
