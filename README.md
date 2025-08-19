This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app) to reproduce the bug loading the chunks of the parent page


## How to reproduce the bug

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to load the parent page.

Please open the Network tab of the browser Dev Tools and click on the `go to child page` link.

Once, the page is loaded, please refresh the page to force the full server side render.

You should be able to see the following result: the 2 `page.js` chunks of the current and the parent pages are loaded.

![The network tab of the browser Dev Tools showing the 2 chunks of the current and the parent pages](image.png)


## Origin of the bug

The `ClientReferenceManifestPlugin` [webpack plugin](https://github.com/vercel/next.js/blob/v15.4.7/packages/next/src/build/webpack/plugins/flight-manifest-plugin.ts) is responsible of creating the manifest of each page. It checks every segment of a page and merge the manifests of the parent segments. The merge task takes into account the segments of the page but the final part (See function [entryNameToGroupName](https://github.com/vercel/next.js/blob/v15.4.7/packages/next/src/build/webpack/plugins/flight-manifest-plugin.ts#L164-L187)).

Once the page manifest is generated, it's associated to a group which does not consider that when a module is used both in a `layout.js` and a `page.js` file in the same segemnt level, the `layout.js` manifest has more priority than the `page.js` manifest. Otherwise, a child page would load the `page.js` chunks in addition to the `layout.js` chunks. Which is the current behavior right now.


## More explainations

The page tree of the reproducible is the following:

```js
├── layout.js   (using `next/script`)
├── page.js     (using `next/script`)
└── child
    └── page.js (NOT using `next/script`)
```

Each page manifest will be associated to a group name this way:

```js
├── layout.js   ⟶ `app`
├── page.js     ⟶ `app`
└── child
    └── page.js ⟶ `app/child`
```

At first, the manifest of the child `page.js` file includes the `next/script` module because it's used in the `layout.js` file. For now, the associated chunks to the `next/script` module are the ones from the `layout.js` file.

But, since both the `layout.js` file and the parent `page.js` file are associated in the same group (`app`), the next segment iteration will associate the chunks of the parent `page.js` file to the `next/script` module.
