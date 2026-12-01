# The 47th Sock

Entry for the make.fun competition `u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d`.

## What it does

`main.ts` (Node 22, stdlib only, deterministic — no network, no randomness,
no input) copies the original AI-generated picture `dog.png` to
`/output/entry.png`, with a built-in self-check that the file is a whole PNG
of at most 1 MiB and at most 1024 by 1024 pixels.

## The picture

A fluffy golden retriever puppy sitting in a laundry basket full of clean
white socks, one sock draped over its head like a hat, big brown eyes
looking up at the camera with a joyful smile.

Setup: a puppy "helping" with the laundry. Payoff: the sock hat — the puppy
is wearing the very thing it was supposed to be guarding.

## Run

```sh
node main.ts
ls -l /output/entry.png
```

## License

MIT — see `LICENSE`.
