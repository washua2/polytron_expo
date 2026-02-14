/**
 * 防抖函数 - 在事件被触发n秒后再执行回调，如果在这n秒内又被触发，则重新计时
 * @param func 要防抖的函数
 * @param delay 延迟时间（毫秒）
 * @returns 防抖后的函数
 */
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  delay: number
): (...args: Parameters<T>) => void {
  let timeoutId: ReturnType<typeof setTimeout> | null = null;
  
  return (...args: Parameters<T>) => {
    if (timeoutId) {
      clearTimeout(timeoutId);
    }
    
    timeoutId = setTimeout(() => {
      func(...args);
    }, delay);
  };
}

/**
 * 节流函数 - 规定在一个单位时间内，只能触发一次函数
 * @param func 要节流的函数
 * @param limit 时间间隔（毫秒）
 * @returns 节流后的函数
 */
export function throttle<T extends (...args: any[]) => any>(
  func: T,
  limit: number
): (...args: Parameters<T>) => void {
  let inThrottle: boolean = false;
  
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => {
        inThrottle = false;
      }, limit);
    }
  };
}

/**
 * 防抖节流组合函数 - 先防抖，再节流
 * @param func 要处理的函数
 * @param debounceDelay 防抖延迟时间（毫秒）
 * @param throttleLimit 节流时间间隔（毫秒）
 * @returns 处理后的函数
 */
export function debounceThrottle<T extends (...args: any[]) => any>(
  func: T,
  debounceDelay: number,
  throttleLimit: number
): (...args: Parameters<T>) => void {
  const debouncedFunc = debounce(func, debounceDelay);
  return throttle(debouncedFunc, throttleLimit);
}
