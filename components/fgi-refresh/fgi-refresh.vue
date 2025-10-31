<template>
	<view 
		class="fgi-refresh" 
		:style="{ opacity: opacity, visibility: isRefreshing ? 'visible' : 'hidden' }"
	>
		<image 
			class="refresh-logo" 
			:class="{ 'refresh-loading': isRefreshing }"
			:src="currentLogoUrl" 
			mode="aspectFit"
		>
		</image>
		<text class="refresh-text">{{ text }}</text>
	</view>
</template>

<script setup>
import { ref, watch, computed } from 'vue'

// 默认 Logo（Base64 编码，确保跨平台兼容）
const defaultLogo = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGQAAABkCAYAAABw4pVUAAAACXBIWXMAAAsTAAALEwEAmpwYAAADW0lEQVR4nO2dS2sUQRSFv0RQEQRXCM...' // 这里应该是完整的 Base64

// Props
const props = defineProps({
	// 是否正在刷新
	isRefreshing: {
		type: Boolean,
		default: false
	},
	// Logo图片地址（支持网络图片、本地图片、Base64）
	logoUrl: {
		type: String,
		default: ''
	}
})

// 内部状态
const opacity = ref(0)
const text = ref('下拉刷新')

// 计算当前使用的 Logo
const currentLogoUrl = computed(() => {
	return props.logoUrl || defaultLogo
})

// 监听刷新状态变化
watch(() => props.isRefreshing, (newVal) => {
	if (newVal) {
		// 开始刷新
		opacity.value = 1
		text.value = '加载中...'
	}
})

// 暴露给父组件的方法
const show = () => {
	opacity.value = 1
}

const hide = (showComplete = true) => {
	if (showComplete) {
		text.value = '刷新完成'
		setTimeout(() => {
			opacity.value = 0
			setTimeout(() => {
				text.value = '下拉刷新'
			}, 300)
		}, 500)
	} else {
		opacity.value = 0
		setTimeout(() => {
			text.value = '下拉刷新'
		}, 300)
	}
}

defineExpose({
	show,
	hide
})
</script>

<style lang="scss" scoped>
/* 自定义下拉刷新样式 */
.fgi-refresh {
	position: fixed;
	top: 0;
	left: 0;
	right: 0;
	bottom: 0;
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
	background: rgba(255, 255, 255, 0.95);
	z-index: 9999;
	transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
	overflow: hidden;
	/* #ifndef APP-NVUE */
	backdrop-filter: blur(10px);
	/* #endif */
	pointer-events: none;
	
	.refresh-logo {
		width: 120rpx;
		height: 120rpx;
		margin-bottom: 24rpx;
		transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
		
		&.refresh-loading {
			animation: logo-pulse 1.5s cubic-bezier(0.4, 0, 0.2, 1) infinite;
		}
	}
	
	.refresh-text {
		font-size: 28rpx;
		color: #666;
		font-weight: 500;
		letter-spacing: 1rpx;
	}
}

@keyframes logo-pulse {
	0%, 100% {
		transform: scale(1) rotate(0deg);
		opacity: 1;
	}
	25% {
		transform: scale(1.15) rotate(90deg);
		opacity: 0.85;
	}
	50% {
		transform: scale(1) rotate(180deg);
		opacity: 1;
	}
	75% {
		transform: scale(1.15) rotate(270deg);
		opacity: 0.85;
	}
}

/* 暗黑模式适配 */
@media (prefers-color-scheme: dark) {
	.fgi-refresh {
		background: rgba(0, 0, 0, 0.95);
		
		.refresh-text {
			color: #ccc;
		}
	}
}
</style>

