# Kryptaren responsive layout contract

The shared layout contract is identical in Vue/Nuxt and React/Next:

| viewport | columns | gutter |
|---|---:|---:|
| narrow, including 320/390 px | 4 | 1rem |
| medium, from 48rem / 768 px | 8 | 2rem |
| wide, from 64rem / 1024 px | 12 | 3rem |

At 1440 px the grid remains 12 columns. Dashboard surfaces may use the full available width (`dashboard` or `fluid`); readable content uses the default `72ch` maximum. All layout primitives use logical `padding-inline`, `margin-inline`, and `text-align:start` so RTL does not require a second component API.

```vue
<KryptarenContainer dashboard>
  <KryptarenGrid gap="1rem">
    <KryptarenGridItem :span="4" :span-md="4" :span-lg="3">İş alanı</KryptarenGridItem>
    <KryptarenGridItem :span="4" :span-md="4" :span-lg="9">Kart galerisi</KryptarenGridItem>
  </KryptarenGrid>
</KryptarenContainer>
```

`GridItem` falls back from wide to medium to narrow values. Nested grids stay independent; `subgrid` is opt-in and has a repeated-column fallback where the browser does not support CSS subgrid. The primitives do not reorder children, so DOM order and tab order remain source order.
