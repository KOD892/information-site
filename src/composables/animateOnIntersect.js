// import { useIntersectionObserver } from "@vueuse/core";

// /**
//  * A Vue composable to trigger a GSAP animation when an element enters the viewport.
//  * It's a best practice to name composables with a "use" prefix.
//  *
//  * @param {import('vue').Ref<HTMLElement | null>} targetElement - A Vue ref pointing to the DOM element to observe.
//  * @param {(element: HTMLElement) => import('gsap').core.Animation} createAnimation - A callback function that receives the target element
//  * and should return a GSAP animation (Timeline or Tween).
//  * @returns {{stopObserver: () => void}} - An object containing a function to stop the IntersectionObserver for cleanup.
//  */
// export function useAnimateOnIntersect(targetElement, createAnimation) {
//   let animation = null;

//   const { stop: stopObserver } = useIntersectionObserver(
//     targetElement,
//     ([{ isIntersecting }]) => {
//       // Lazily create the animation on first intersection to ensure the element is mounted.
//       if (targetElement.value && !animation) {
//         animation = createAnimation(targetElement.value);
//         animation.pause(); // Ensure it starts in a paused state to be controlled.
//       }

//       if (animation) {
//         if (isIntersecting) {
//           animation.play();
//         } else {
//           animation.reverse();
//         }
//       }
//     }
//   );

//   return { stopObserver };
// }
import { unref } from "vue";
import { useIntersectionObserver } from "@vueuse/core";

/**
 * @param {import('vue').Ref<HTMLElement | null> | HTMLElement[]} targets
 * @param {(el: HTMLElement) => import('gsap').core.Animation} createAnimation
 * @param {{ reverse?: boolean }} options
 */
export function useAnimateOnIntersect(targets, createAnimation, { reverse = true } = {}) {
  const animations = new WeakMap();

  const resolveTargets = () => {
    const value = unref(targets);
    if (!value) return [];
    return Array.isArray(value) ? value : [value];
  };

  const { stop: stopObserver } = useIntersectionObserver(
    resolveTargets,
    (entries) => {
      for (const entry of entries) {
        const el = entry.target;

        if (!animations.has(el)) {
          const anim = createAnimation(el);
          anim.pause();
          animations.set(el, anim);
        }

        const anim = animations.get(el);
        if (entry.isIntersecting) {
          anim.play();
        } else if (reverse) {
          anim.reverse();
        }
      }
    }
  );

  return { stopObserver };
}
