package migrations

import (
	"context"

	"go.laravel.com/db"
	"go.laravel.com/schema"
)

func createLanguagesTable(ctx context.Context) error {
	if err := schema.Create(ctx, "languages", func(table *schema.Blueprint) {
		table.ID()
		table.String("name")
		table.String("slug").Unique()
	}); err != nil {
		return err
	}

	languages := []db.Values{
		{"name": "Plain text", "slug": "plaintext"},
		{"name": "Go", "slug": "go"},
		{"name": "JavaScript", "slug": "javascript"},
		{"name": "TypeScript", "slug": "typescript"},
		{"name": "Python", "slug": "python"},
		{"name": "PHP", "slug": "php"},
		{"name": "Rust", "slug": "rust"},
		{"name": "Java", "slug": "java"},
		{"name": "C", "slug": "c"},
		{"name": "C++", "slug": "cpp"},
		{"name": "C#", "slug": "csharp"},
		{"name": "Shell", "slug": "shell"},
		{"name": "JSON", "slug": "json"},
		{"name": "YAML", "slug": "yaml"},
		{"name": "Markdown", "slug": "markdown"},
		{"name": "SQL", "slug": "sql"},
		{"name": "HTML", "slug": "html"},
		{"name": "CSS", "slug": "css"},
	}

	for _, language := range languages {
		if err := db.Table("languages").Insert(ctx, language); err != nil {
			return err
		}
	}

	return nil
}
