React Application Debugging Report

Date: 2025-08-08
Developer: Brian Achira
Tool Used: React Developer Tools (Browser Extension – Chrome/Firefox)
1. Project Overview

This project is a sample React application simulating a small e-commerce store.
It contains multiple components that use state and props, making it a good case study for debugging and performance optimization.

Main Components:

    App.js – Root component, holds cart state.

    ProductList.js – Displays a list of products.

    ProductItem.js – Displays individual product details and “Add to Cart” button.

    Cart.js – Displays cart items.

2. Tools & Environment Setup

    React Developer Tools browser extension installed (for Chrome/Firefox).

    Development environment set up with either:

        create-react-app

        or Vite (npm create vite@latest my-app)

    Project started with:

    npm start       # For Create React App
    npm run dev     # For Vite

3. Debugging Process
3.1 Inspecting the Component Tree

    Opened React Developer Tools.

    Navigated to Components tab to explore the hierarchy:

    App
      ├── ProductList
      │     ├── ProductItem (x3)
      └── Cart

    Observed state and props for each component in the right-hand panel.

3.2 Issues Identified
Issue 1: Missing Props

    Component: ProductItem

    Observation: props.price showed as undefined.

    Cause: In ProductList, the prop was passed as cost instead of price.

    Fix:

    - <ProductItem name={product.name} cost={product.price} description={product.description} />
    + <ProductItem name={product.name} price={product.price} description={product.description} />

Issue 2: Incorrect State Update

    Component: Cart

    Observation: Clicking "Add to Cart" repeatedly added the same product but state didn’t trigger re-render properly.

    Cause: The state array was mutated directly (push) instead of creating a new array.

    Fix:

    - cartItems.push(product);
    - setCartItems(cartItems);
    + setCartItems([...cartItems, product]);

Issue 3: Unnecessary Re-renders

    Component: ProductItem

    Observation: Component re-rendered every time cart state changed, even if props were the same.

    Cause: Parent re-render triggered all children.

    Fix: Added React.memo to prevent re-renders unless props change.

    export default React.memo(ProductItem);

4. Steps Taken in React DevTools

    Selected components to inspect props and state.

    Used State Inspector to monitor state changes during interactions.

    Used Profiler tab to detect unnecessary renders.

    Applied fixes and reloaded the app to confirm the issues were resolved.

5. Verification After Fixes

    Product prices display correctly.

    Cart updates without mutating state.

    Profiler shows reduced renders for ProductItem.

    Application works as intended.

6. Conclusion & Recommendations

Resolved:

    Missing props

    State mutation issues

    Performance inefficiency

Next Steps:

    Add PropTypes to validate props early.

    Consider using Context API or Redux for scalable state management.
