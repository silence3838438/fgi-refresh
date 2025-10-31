import { ref } from 'vue'
import { onPullDownRefresh } from '@dcloudio/uni-app'

/**
 * 下拉刷新 Composable
 * 统一管理下拉刷新动画和逻辑
 * 
 * @param {Function} loadDataFn - 加载数据的函数（必须返回 Promise）
 * @param {Object} options - 配置项
 * @param {boolean} options.showToast - 是否显示加载提示（默认 false）
 * @param {Function} options.onSuccess - 加载成功回调
 * @param {Function} options.onError - 加载失败回调
 * 
 * @example
 * // 在页面中使用
 * import { useRefresh } from '@/uni_modules/fgi-refresh/composables/useRefresh'
 * 
 * const { customRefreshRef, isRefreshing } = useRefresh(async () => {
 *   await loadBanners()
 *   await loadHotShops()
 * })
 * 
 * // 在模板中添加
 * <fgi-refresh ref="customRefreshRef" :isRefreshing="isRefreshing" />
 */
export function useRefresh(loadDataFn, options = {}) {
  const {
    showToast = false,
    onSuccess = null,
    onError = null
  } = options

  // 自定义下拉刷新组件ref
  const customRefreshRef = ref(null)
  const isRefreshing = ref(false)

  // 注册下拉刷新监听
  onPullDownRefresh(async () => {
    try {
      // 显示自定义刷新动画
      isRefreshing.value = true

      // 执行数据加载
      if (typeof loadDataFn === 'function') {
        await loadDataFn()
      }

      // 成功回调
      if (typeof onSuccess === 'function') {
        onSuccess()
      }

      // 停止原生下拉刷新
      uni.stopPullDownRefresh()

      // 隐藏自定义刷新动画
      if (isRefreshing.value) {
        customRefreshRef.value?.hide()
        setTimeout(() => {
          isRefreshing.value = false
        }, 800)
      }
    } catch (error) {
      console.error('[fgi-refresh] 下拉刷新失败:', error)
      
      // 错误回调
      if (typeof onError === 'function') {
        onError(error)
      } else if (showToast) {
        uni.showToast({
          title: '刷新失败',
          icon: 'none'
        })
      }

      // 停止刷新状态
      uni.stopPullDownRefresh()
      isRefreshing.value = false
      customRefreshRef.value?.hide(false)
    }
  })

  // 手动触发刷新
  const refresh = async () => {
    isRefreshing.value = true
    try {
      if (typeof loadDataFn === 'function') {
        await loadDataFn()
      }
      customRefreshRef.value?.hide()
      setTimeout(() => {
        isRefreshing.value = false
      }, 800)
    } catch (error) {
      console.error('[fgi-refresh] 手动刷新失败:', error)
      isRefreshing.value = false
      customRefreshRef.value?.hide(false)
      
      if (typeof onError === 'function') {
        onError(error)
      }
    }
  }

  return {
    customRefreshRef,
    isRefreshing,
    refresh // 暴露手动刷新方法
  }
}

