# Next.js App Router Example

Demonstrates `@flibbertigibbeting/loading-message` with Next.js 14 App Router.

## Examples Included

1. **Basic Spinners** — Various spinner types side by side
2. **Loading Messages** — Cycling messages with spinner
3. **Button Loading State** — Common button pattern
4. **Custom Hook** — Progress indicator with `useLoadingMessage`
5. **Simulated API Call** — Loading, success, and error states

## Run Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Key Patterns

### Button with Loading
```tsx
<button disabled={isLoading}>
  {isLoading ? <Spinner type="circle" size={16} /> : 'Submit'}
</button>
```

### API Loading State
```tsx
{isLoading ? (
  <LoadingMessage messages={["Loading..."]} spinnerType="orbit" />
) : (
  <Content data={data} />
)}
```
