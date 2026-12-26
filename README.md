# RAGE:MP CEF Types

A lightweight TypeScript wrapper for RAGE:MP CEF events. When the RAGE:MP API is unavailable, the wrapper logs event calls to the browser console.

## Installation

Copy `mp.ts` into your project, for example to `src/utils/rage.ts`.

## Usage

```typescript
import { mp } from './utils/rage';

const myEvent = (message: string) => {
    console.log(message);
};

mp.events.add('myEvent', myEvent);
```
