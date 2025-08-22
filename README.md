## Todo App (Optimized with React.memo, useCallback, and useMemo)

This is a small React Todo application built to practice performance optimization concepts like:

React.memo → Prevents unnecessary re-renders of child components.

useCallback → Memoizes functions so they aren’t recreated on every render.

useMemo → Memoizes derived values (like total task count).

## Features

Add new tasks

Edit existing tasks

Delete tasks

View total number of tasks

Optimized re-rendering with React hooks

## Technologies Used

React (with functional components + hooks)

React.memo, useCallback, useMemo

## Optimizations

TodoInput, TodoList, and TodoItem wrapped with React.memo.

Functions (onAddTodo, onDeleteTodo, onEditTodo) wrapped in useCallback.

totalCount derived with useMemo to avoid recalculation on every render.

## Demo

When you add, edit, or delete tasks, only the relevant component re-renders instead of the entire tree.

## How to Run

Clone the repo

Install dependencies

npm install


Start the dev server

npm start


This project is mainly for learning React optimization patterns in a real-world example.