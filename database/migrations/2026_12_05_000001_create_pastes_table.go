package migrations

import (
	"context"

	"go.laravel.com/schema"
)

func createPastesTable(ctx context.Context) error {
	return schema.Create(ctx, "pastes", func(table *schema.Blueprint) {
		table.ID()
		table.ForeignID("user_id").Nullable().References("users").NullOnDelete()
		table.ForeignID("language_id").Constrained().RestrictOnDelete()
		table.String("slug").Unique()
		table.String("title").Nullable()
		table.Text("content")
		table.Enum("visibility", "public", "unlisted", "private").Default("public")
		table.BigInteger("views_count").Default(0)
		table.Timestamp("expires_at").Nullable()
		table.Timestamps()

		table.Index("user_id", "created_at")
		table.Index("visibility", "created_at")
		table.Index("expires_at")
	})
}
