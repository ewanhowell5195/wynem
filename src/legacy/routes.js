export default [
  { path: "/", page: "home" },
  {
    path: "/commands/:path(.*)?",
    page: "commands",
    meta: {
      title: "Commands - Wynem",
      description: "View all of Wynem's commands"
    }
  },
  {
    path: "/colours",
    page: "colours",
    meta: {
      title: "Colours - Wynem",
      description: "View a colour palette"
    }
  },
  {
    path: "/privacy",
    page: "privacy",
    meta: {
      title: "Privacy Policy - Wynem",
      description: "View the Privacy Policy for Wynem"
    }
  },
  {
    path: "/terms",
    page: "terms",
    meta: {
      title: "Terms of Service - Wynem",
      description: "View the Terms of Service for Wynem"
    }
  },
  {
    path: "/cem",
    page: "cem",
    meta: {
      title: "Custom Entity Models - Wynem",
      description: "View the Custom Entity Models for OptiFine"
    }
  },
  {
    path: "/cemanimation",
    page: "cemanimation",
    meta: {
      title: "CEM Animation Documentation - Wynem",
      description: "View the CEM Animation documentation for OptiFine"
    }
  },
  {
    path: "/features",
    page: "features",
    meta: {
      title: "Features - Wynem",
      description: "View all of Wynem's main features, what they each do, and how you can use each one in your server!"
    }
  },
  { path: "/features/:name([^/.]+)", page: "feature" },
  {
    path: "/dashboard/:id([0-9]+|personal)?/:section([\\w-]+)?/:action(new|edit|import|duplicate)?/:name?/:command?",
    page: "dashboard",
    meta: {
      persistent: true,
      title: "Dashboard - Wynem",
      description: "Manage Wynem in your servers"
    }
  },
  {
    path: "/embeds",
    page: "embeds",
    meta: {
      title: "Embed Showcase - Wynem",
      description: "Test page for the website's Discord mock system."
    }
  }
]
