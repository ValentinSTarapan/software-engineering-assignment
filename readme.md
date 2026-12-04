> File: readme.md
>
> Author: The team
>
> AI: 0% (No AI)

# Software Engineering Assignment (Group 4)
* Ben Garratt
* Toby Gore
* Trapin Sorrin 
* Dan Ball


# How to run

## Install
```
npm install --force
npm install --workspace=server/ --force
npm install --workspace=client/ --force
npm install --workspace=shared/ --force
```

## Build `shared/`
```sh
npm run shared:build
```

## How to run

### Run the client in one terminal

```sh
npm run client:dev
```

### Run the server in a second terminal
```sh
npm run server:build && npm run server:start
```
