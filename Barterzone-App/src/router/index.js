import { createWebHistory, createRouter } from "vue-router";

const routes = [
  {
    path: "/",
    redirect: { name: "signup" },
  },
  {
    path: "/:pathMatch(.*)*",
    name: "not-found",
    component: () =>
      import(/* webpackChunkName: "not-found" */ "../views/NotFound.vue"),
  },
  {
    path: "/home",
    name: "home",
    component: () => import(/* webpackChunkName: "home" */ "../views/Home.vue"),
  },
  {
    path: "/categories",
    name: "categories",
    component: () =>
      import(/* webpackChunkName: "categories" */ "../views/Categories.vue"),
  },
  {
    path: "/signup",
    name: "signup",
    component: () =>
      import(/* webpackChunkName: "signup" */ "../views/SignUp.vue"),
  },
  {
    path: "/barter",
    name: "barter",
    component: () =>
      import(/* webpackChunkName: "barter" */ "../views/Barter.vue"),
  },
  {
    path: "/home-cart",
    name: "home-cart",
    component: () =>
      import(/* webpackChunkName: "home-cart" */ "../views/HomeCart.vue"),
  },
  {
    path: "/cart-barter",
    name: "cart-barter",
    component: () =>
      import(/* webpackChunkName: "cart-barter" */ "../views/CartBarter.vue"),
  },
  {
    path: "/setting",
    name: "setting",
    redirect: { name: "profile" },
    component: () =>
      import(/* webpackChunkName: "profile" */ "../views/Setting.vue"),
    children: [
      {
        path: "profile",
        name: "profile",
        component: () =>
          import(
            /* webpackChunkName: "user-profile" */ "../views/UserProfile.vue"
          ),
      },
      {
        path: "membership",
        name: "membership",
        component: () =>
          import(
            /* webpackChunkName: "membership" */ "../views/Membership.vue"
          ),
      },
      {
        path: "payment",
        name: "payment",
        component: () =>
          import(
            /* webpackChunkName: "membership" */ "../views/PaymentMethod.vue"
          ),
      },
      {
        path: "purchase",
        name: "purchase",
        component: () =>
          import(/* webpackChunkName: "purchase" */ "../views/Purchase.vue"),
      },
      {
        path: "notification",
        name: "notification",
        component: () =>
          import(
            /* webpackChunkName: "notification" */ "../views/Notification.vue"
          ),
      },
    ],
  },
  {
    path: "/signin",
    name: "signin",
    component: () =>
      import(/* webpackChunkName: "signin" */ "../views/SignIn.vue"),
  },
  {
    path: "/success-signup",
    name: "success-signup",
    component: () =>
      import(/* webpackChunkName: "signin" */ "../views/SuccessSignUp.vue"),
  },
  {
    path: "/otp",
    name: "otp",
    component: () =>
      import(/* webpackChunkName: "signin" */ "../views/OTP.vue"),
  },
  {
    path: "/create-password",
    name: "create-password",
    component: () =>
      import(/* webpackChunkName: "signin" */ "../views/CreatePassword.vue"),
  },
  {
    path: "/reset-password",
    name: "reset-password",
    component: () =>
      import(/* webpackChunkName: "password" */ "../views/ResetPassword.vue"),
  },
  {
    path: "/help",
    name: "help",
    component: () => import(/* webpackChunkName: "help" */ "../views/Help.vue"),
  },
  {
    path: "/about-us",
    name: "about-us",
    component: () =>
      import(/* webpackChunkName: "about-us" */ "../views/AboutUs.vue"),
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
