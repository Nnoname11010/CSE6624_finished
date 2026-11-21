1. Which DOM method did you use to update the page?
I used textContent to update the score/messages, classList.add() for visual feedback, and createElement() to add answer badges.

2. What happens if localStorage is disabled?
If localStorage is disabled, it throws a SecurityError, so I wrap it in try...catch so the page keeps working in memory without crashing.

3. How is your feature different from a classmate's?
Instead of a basic list, my feature is custom-built for a board game cafe—it dynamically tracks quiz history badges and filters games by player count.