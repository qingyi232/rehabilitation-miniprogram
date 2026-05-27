<script>
	export default {
		onLaunch: function() {
			console.log('App Launch')
		},
		onShow: function() {
			console.log('App Show')
		},
		onHide: function() {
			console.log('App Hide')
		}
	}
</script>

<style lang="scss">
	@import "@/common/theme.scss";

	page {
		background: $bg-page;
		color: $text-primary;
		font-family: "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
	}
</style>
