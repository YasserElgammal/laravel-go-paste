package factories

import (
	"go.laravel.com/factory"

	"app/models"
)

var Language = factory.New(func(fake *factory.Faker) models.Language {
	return models.Language{
		Name: fake.Unique().Word(),
		Slug: fake.Unique().Slug(),
	}
})

var Paste = factory.New(func(fake *factory.Faker) models.Paste {
	title := fake.Sentence()

	return models.Paste{
		Slug:       fake.Unique().Alphanumeric(12),
		Title:      &title,
		Content:    fake.Paragraphs(2),
		Visibility: "public",
	}
}).For("language", Language)
