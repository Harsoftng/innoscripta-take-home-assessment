# Development Notes

## Implementation Decisions

### Backend Architecture

I went with a service-repository pattern for the article scraping logic. Each news source has its own scraper class implementing a common interface - makes it easy to add new sources later.

The ArticleService handles the normalization and saving of articles. Had to do some tweaking to handle duplicate articles across sources (using URL as unique identifier).

### Database Design

Added full-text indexes on the articles table for better search performance. The user_preferences table uses a polymorphic-ish approach where preference_type + preference_id can reference sources, categories, or authors. Not pure polymorphic relations, but works well for this use case.

### Frontend State Management

Redux Toolkit made this pretty straightforward. I separated concerns into feature-based slices (auth, articles, feed, preferences). Could have used Context API for simpler state, but Redux scales better and the devtools are great for debugging.

### Personalized Feed Algorithm

Currently using a basic OR query - shows articles that match ANY of the user's preferred sources, categories, or authors. Could definitely improve this with:
- Weighted scoring based on how many preferences match
- Time decay for older articles
- User interaction tracking (clicks, time spent)

### Known Issues / TODOs

- Article scraping could be moved to queued jobs for better performance
- Need to add rate limiting on the API endpoints
- The Guardian API sometimes returns weird HTML in the body field - should strip that
- Mobile navigation could use a hamburger menu instead of hidden links
- Should add proper error boundaries in React
- Need to implement refresh tokens for better security

### Testing

Added some basic structure but didn't have time to write comprehensive tests. Would focus on:
- Backend: Feature tests for API endpoints, unit tests for ArticleService
- Frontend: Component tests with React Testing Library, Redux state tests

### Performance Considerations

- Article images load without lazy loading - should add that
- Could use pagination cursor instead of page numbers for better performance
- Redis caching isn't fully utilized yet

## Time Breakdown

Roughly spent:
- Backend setup & models: 2-3 hours
- Scraper services: 2 hours
- Frontend setup & Redux: 2-3 hours
- UI components & pages: 3-4 hours
- Docker setup: 1 hour
- Documentation: 1 hour

Total: ~15-16 hours (spread over a few days)

## If I Had More Time

1. **Better feed algorithm** - ML-based recommendations using collaborative filtering
2. **Article de-duplication** - Handle same story from multiple sources
3. **Email notifications** - Daily digest of new articles matching preferences
4. **Bookmarking/favorites** - Let users save articles
5. **Social sharing** - Share articles to Twitter, Facebook, etc.
6. **Dark mode** - Already have Tailwind, just need to implement the toggle
7. **Advanced filters UI** - Date range picker, multi-select dropdowns
8. **Article preview modal** - Show article without leaving the site
9. **Reading list** - Queue articles to read later
10. **Export preferences** - Import/export user settings

## Interesting Challenges

The fulltext search in MySQL required using `whereFullText()` which isn't available in older Laravel versions. Had to make sure the indexes were properly set up in migrations.

React Router v6 has a different API than v5 - the `<Route>` component structure took a minute to figure out.

Getting Docker networking right between services always takes some trial and error. Had to make sure the nginx configs were pointing to the right container names.

## Design Choices

Went with a blue/indigo color scheme (Tailwind's default indigo) - professional but not boring. Cards for articles give a modern, clean look. Kept it minimal - no unnecessary animations or flashy effects.

## Final Thoughts

This was a fun project! The requirements were clear and it hits a good balance between showing full-stack skills without being overwhelming. The personalized feed feature is the most interesting part - lots of room to get creative with algorithms there.

Built it to be easily extensible - adding new news sources is just creating a new scraper class, and the frontend is component-based so new features slot in nicely.
