/**
 * Carousel Module
 * @description Exports carousel components with different functionality
 */

// Імпортуємо класи
import CarouselCore from './core.js'
import SwipeCarouselCore from './swipe.js'

// Basic carousel with core functionality
export const Carousel = CarouselCore

// Enhanced carousel with touch/swipe support  
export const SwipeCarousel = SwipeCarouselCore

// Default export is the SwipeCarousel which has all functionality
export default SwipeCarouselCore
