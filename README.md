# Ask HR

Employees ask handbook questions and get a cited answer, or the question goes to HR. HR sees the questions at `/hr`.

## Run
```
npm start      # http://localhost:3000, mock mode by default
```
HR inbox: `/hr`, PIN `hr-demo` (env `HR_PIN`).

## Modes
- `AI_MODE=mock` (default): canned answers for the 5 FAQ questions, everything else goes to HR.
- `?ai=real`: calls `AI_BASE_URL/chat/completions` with `AI_MODEL` and `AI_API_KEY` from the server environment.

## Env
`AI_MODE` `AI_API_KEY` `AI_BASE_URL` `AI_MODEL` `HR_PIN` (see `.env.example`).

## Notes
Handbook and FAQ chips come from `data/handbook.json` and `data/faq-seed.json`. Tickets are kept in memory.
