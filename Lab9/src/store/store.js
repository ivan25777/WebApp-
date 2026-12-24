import {configureStore} from '@reduxjs/toolkit'
import productsReducer from './productsSlice.js'
import postsReducer from './postsSlice.js'
export const store=configureStore({reducer:{products:productsReducer,posts:postsReducer}})
