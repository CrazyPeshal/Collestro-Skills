# BEFORE — what a generic agent answers

> Great idea! Here's a search bar implementation for your invoices page:
>
> ```jsx
> const [query, setQuery] = useState('');
> const results = invoices.filter(i =>
>   i.number.toLowerCase().includes(query.toLowerCase()));
> ```
>
> Plus some styling suggestions, debouncing advice, and "you might also consider full-text search with Elasticsearch for scale!"

**What's wrong with it (checkable):**

1. It chose the solution before stating the problem. "Easier to find" could mean search — or sorting, or filtering by status/date/amount, or better default ordering (most overdue first), or renaming "Invoices" to "Your invoices", or a link from the client page. Building search first tests nothing.
2. No user, no situation, no barrier, no measurable outcome — so there is no way to know later whether the change worked.
3. No options or trade-offs; one solution presented as the solution.
4. The code invents `invoices` being already in memory — unknown for a billing system, and wrong at real volumes.
5. No verification: nothing says what would prove "easier to find" happened.
