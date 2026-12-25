# Promise All Limited

`Promise.all` with parallel limit.

## Install
```
yarn add install @satankebab/promise-all-limited
```

## Example usage with fetch

```ts
import { promiseAllLimited } from '@satankebab/promise-all-limited';

const urlsToFetch = ['https://google.com', 'https://screenmanager.tech', 'https://mtgstocks.com', 'https://something-else.com'];

// Every fetch function needs to be wrapped with a function so we can control when the fetch is executed
const jobs = urlsToFetch.map(url => () => fetch(url))

promiseAllLimited(
  2,
  jobs,
).then(console.log)
// Will fetch those urls, maximum of parallel requests is 2
```

## Error handling

It behaves the same as `Promise.all`. The only difference is that when an error occurs, the jobs that have not already started will not be started.

```ts
promiseAllLimited(
  2,
  jobs,
).then(console.log).catch(erorr => {
  console.error(error)
})
```
or
```ts
try {
  const result = await promiseAllLimited(
    2,
    jobs,
  )
  console.log(result)
} catch(error) {
  console.error(error)
}
```
or any way you prefer.

## Run all jobs, also after an error

Use `promiseAllSettledLimited` when the jobs do not need each other. It is `Promise.allSettled` with a parallel limit: it runs all jobs and returns one result for each job, in the same order.

```ts
import { promiseAllSettledLimited } from '@satankebab/promise-all-limited';

const results = await promiseAllSettledLimited(2, jobs)

results.forEach((result, index) => {
  if (result.status === 'rejected') {
    console.error(urlsToFetch[index], result.reason)
  }
})
```

A failed job does not reject the returned promise. Always check the results for `rejected`, or the errors are lost.

## Sponsor
This package is sponsored by [ScreenManager - digital signage platform](https://screenmanager.tech).
