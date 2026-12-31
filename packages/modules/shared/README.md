# @product/shared-module

Namespace `Shared`, tag `scope:shared`: components any portal can use. A portal registers `SharedModule` and places a component by listing it in a layout in `config-product`; removing it from the layout removes it.

| Component          | Id                             | Configuration |
| ------------------ | ------------------------------ | ------------- |
| Route progress bar | `Shared.ProgressBar.Component` | `height` (px) |

The bar takes no layout space: it is drawn over the top 3 px of whatever follows it, only while a page is loading.
