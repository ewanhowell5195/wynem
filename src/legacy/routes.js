export default [
  {
    path: "/features",
    page: "features",
    meta: {
      title: "Features - Wynem",
      description: "View all of Wynem's main features, what they each do, and how you can use each one in your server!"
    }
  },
  { path: "/features/:name([^/.]+)", page: "feature" }
]
