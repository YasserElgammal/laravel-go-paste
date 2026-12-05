package pastefiles

import (
	"fmt"

	"go.laravel.com/web"

	"app/handlers/pastes"
)

func Show(r *web.Request) *web.Response {
	paste, err := pastes.FindAccessible(r)
	if err != nil {
		return web.Fail(err)
	}

	return web.Text(paste.Content).
		WithHeader("Content-Type", "text/plain; charset=utf-8").
		WithHeader("X-Content-Type-Options", "nosniff").
		WithHeader("Content-Disposition", fmt.Sprintf(`attachment; filename="%s.txt"`, paste.Slug)).
		WithHeader("Cache-Control", "private, no-store")
}
