package main

import (
	"io"
	"net/http"
	"net/http/httptest"
	"net/url"
	"testing"
)

func TestRouterRouting(t *testing.T) {
	nextServer := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.WriteHeader(http.StatusOK)
		_, _ = w.Write([]byte("next:" + r.URL.Path))
	}))
	defer nextServer.Close()

	apiServer := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.WriteHeader(http.StatusOK)
		_, _ = w.Write([]byte("api:" + r.URL.Path + "?" + r.URL.RawQuery))
	}))
	defer apiServer.Close()

	nextURL, _ := url.Parse(nextServer.URL)
	apiURL, _ := url.Parse(apiServer.URL)
	handler := NewRouterHandler(nextURL, apiURL)

	t.Run("health endpoint", func(t *testing.T) {
		req := httptest.NewRequest(http.MethodGet, "/health", nil)
		w := httptest.NewRecorder()
		handler.ServeHTTP(w, req)

		if w.Code != http.StatusOK {
			t.Fatalf("expected 200, got %d", w.Code)
		}
		if w.Body.String() != `{"status":"OK"}` {
			t.Fatalf("unexpected body: %s", w.Body.String())
		}
	})

	t.Run("proxies /api/* to api upstream with prefix stripped", func(t *testing.T) {
		req := httptest.NewRequest(http.MethodGet, "/api/releases?page=2&limit=10", nil)
		w := httptest.NewRecorder()
		handler.ServeHTTP(w, req)

		body, _ := io.ReadAll(w.Body)
		if string(body) != "api:/releases?page=2&limit=10" {
			t.Fatalf("unexpected api proxy body: %s", string(body))
		}
	})

	t.Run("proxies web pages to next upstream", func(t *testing.T) {
		req := httptest.NewRequest(http.MethodGet, "/versions", nil)
		w := httptest.NewRecorder()
		handler.ServeHTTP(w, req)

		body, _ := io.ReadAll(w.Body)
		if string(body) != "next:/versions" {
			t.Fatalf("unexpected next proxy body: %s", string(body))
		}
	})
}
