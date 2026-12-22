# Shopping cart demo

A local Angular storefront demo. It lists the sample phones, lets you add and remove items, and shows a cart subtotal. The cart resets on reload and does not place orders or collect payment.

This is an Angular 9 example. Use a compatible Node.js version in an isolated development environment; the toolchain is not current.

```sh
npm install --legacy-peer-deps
npm start
```

Open <http://localhost:4200>. Run `npm run build` for a build without a dev server. On a newer Node with OpenSSL 3, this old webpack toolchain may need `NODE_OPTIONS=--openssl-legacy-provider` for the local build.
