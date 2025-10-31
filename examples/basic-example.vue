<template>
	<view class="page">
		<!-- 下拉刷新组件 -->
		<fgi-refresh ref="customRefreshRef" :isRefreshing="isRefreshing" />
		
		<!-- 导航栏 -->
		<view class="nav-bar">
			<text class="nav-title">基础示例</text>
		</view>
		
		<!-- 内容区域 -->
		<scroll-view class="content" scroll-y>
			<!-- 欢迎卡片 -->
			<view class="welcome-card">
				<text class="welcome-icon">👋</text>
				<text class="welcome-title">欢迎使用 fgi-refresh</text>
				<text class="welcome-desc">下拉页面试试看！</text>
			</view>
			
			<!-- 数据列表 -->
			<view class="data-section">
				<view class="section-header">
					<text class="section-title">📊 数据列表</text>
					<text class="section-time">{{ updateTime }}</text>
				</view>
				
				<view class="data-list">
					<view class="data-item" v-for="item in dataList" :key="item.id">
						<view class="item-left">
							<text class="item-icon">{{ item.icon }}</text>
						</view>
						<view class="item-right">
							<text class="item-title">{{ item.title }}</text>
							<text class="item-desc">{{ item.desc }}</text>
						</view>
					</view>
				</view>
			</view>
			
			<!-- 操作按钮 -->
			<view class="action-section">
				<button class="btn-refresh" @click="handleManualRefresh">
					手动刷新
				</button>
				<text class="btn-tip">也可以通过按钮触发刷新</text>
			</view>
		</scroll-view>
	</view>
</template>

<script setup>
import { ref } from 'vue'
import { useRefresh } from '../composables/useRefresh'

// 数据
const dataList = ref([])
const updateTime = ref('')

// 使用下拉刷新 Composable
const { customRefreshRef, isRefreshing, refresh } = useRefresh(async () => {
	// 模拟数据加载
	await loadData()
}, {
	showToast: false,
	onSuccess: () => {
		console.log('[fgi-refresh] 刷新成功')
		uni.showToast({
			title: '刷新成功',
			icon: 'success'
		})
	},
	onError: (error) => {
		console.error('[fgi-refresh] 刷新失败', error)
		uni.showToast({
			title: '刷新失败',
			icon: 'none'
		})
	}
})

// 加载数据
const loadData = async () => {
	// 模拟网络请求延迟
	await new Promise(resolve => setTimeout(resolve, 1500))
	
	// 生成模拟数据
	const icons = ['📱', '💻', '⌚️', '🎧', '📷', '🎮', '💡', '📚', '☕️', '🎵']
	dataList.value = Array.from({ length: 10 }, (_, i) => ({
		id: i + 1,
		icon: icons[i % icons.length],
		title: `数据项 ${i + 1}`,
		desc: `这是第 ${i + 1} 条数据的描述信息`
	}))
	
	// 更新刷新时间
	const now = new Date()
	const hours = String(now.getHours()).padStart(2, '0')
	const minutes = String(now.getMinutes()).padStart(2, '0')
	const seconds = String(now.getSeconds()).padStart(2, '0')
	updateTime.value = `${hours}:${minutes}:${seconds}`
}

// 手动刷新
const handleManualRefresh = async () => {
	await refresh()
}

// 页面加载时初始化数据
loadData()
</script>

<style lang="scss" scoped>
.page {
	min-height: 100vh;
	background: linear-gradient(180deg, #f5f7fa 0%, #e8ecf1 100%);
}

.nav-bar {
	height: 88rpx;
	display: flex;
	align-items: center;
	justify-content: center;
	background: #fff;
	border-bottom: 1px solid #eee;
	
	.nav-title {
		font-size: 36rpx;
		font-weight: bold;
		color: #333;
	}
}

.content {
	height: calc(100vh - 88rpx);
	padding: 20rpx;
}

.welcome-card {
	background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
	border-radius: 24rpx;
	padding: 60rpx 40rpx;
	margin-bottom: 24rpx;
	display: flex;
	flex-direction: column;
	align-items: center;
	box-shadow: 0 8rpx 24rpx rgba(102, 126, 234, 0.3);
	
	.welcome-icon {
		font-size: 80rpx;
		margin-bottom: 24rpx;
	}
	
	.welcome-title {
		font-size: 40rpx;
		font-weight: bold;
		color: #fff;
		margin-bottom: 16rpx;
	}
	
	.welcome-desc {
		font-size: 28rpx;
		color: rgba(255, 255, 255, 0.9);
	}
}

.data-section {
	background: #fff;
	border-radius: 24rpx;
	padding: 32rpx;
	margin-bottom: 24rpx;
	box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.05);
	
	.section-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 24rpx;
		
		.section-title {
			font-size: 32rpx;
			font-weight: bold;
			color: #333;
		}
		
		.section-time {
			font-size: 24rpx;
			color: #999;
			padding: 8rpx 16rpx;
			background: #f5f5f5;
			border-radius: 8rpx;
		}
	}
	
	.data-list {
		display: flex;
		flex-direction: column;
		gap: 16rpx;
		
		.data-item {
			display: flex;
			align-items: center;
			padding: 24rpx;
			background: linear-gradient(135deg, #f5f7fa 0%, #f0f2f5 100%);
			border-radius: 16rpx;
			transition: all 0.3s ease;
			
			&:active {
				transform: scale(0.98);
			}
			
			.item-left {
				width: 80rpx;
				height: 80rpx;
				display: flex;
				align-items: center;
				justify-content: center;
				background: #fff;
				border-radius: 50%;
				margin-right: 24rpx;
				box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);
				
				.item-icon {
					font-size: 48rpx;
				}
			}
			
			.item-right {
				flex: 1;
				display: flex;
				flex-direction: column;
				gap: 8rpx;
				
				.item-title {
					font-size: 28rpx;
					font-weight: 500;
					color: #333;
				}
				
				.item-desc {
					font-size: 24rpx;
					color: #666;
				}
			}
		}
	}
}

.action-section {
	display: flex;
	flex-direction: column;
	align-items: center;
	padding: 40rpx 0;
	
	.btn-refresh {
		width: 400rpx;
		height: 88rpx;
		line-height: 88rpx;
		background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
		color: #fff;
		border-radius: 44rpx;
		font-size: 32rpx;
		font-weight: bold;
		border: none;
		box-shadow: 0 8rpx 24rpx rgba(102, 126, 234, 0.3);
		transition: all 0.3s ease;
		
		&:active {
			transform: scale(0.95);
		}
	}
	
	.btn-refresh::after {
		border: none;
	}
	
	.btn-tip {
		margin-top: 20rpx;
		font-size: 24rpx;
		color: #999;
	}
}
</style>

