const initBadgeEffect = () => {
    const card = document.getElementById('avatarCard')
    const glare = document.getElementById('badgeGlare')

    // 傾斜靈敏度（數字越大幅度越大，建議 12 - 20 之間）
    const MAX_ROTATION = 16

    if (!card || !glare) return

    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect()
        const x = e.clientX - rect.left // 滑鼠在卡片內的 X 座標
        const y = e.clientY - rect.top  // 滑鼠在卡片內的 Y 座標

        const centerX = rect.width / 2
        const centerY = rect.height / 2

        // 計算中心偏移百分比 (-1 到 +1)
        const percentX = (x - centerX) / centerX
        const percentY = (y - centerY) / centerY

        // 傾斜旋轉 滑鼠往下移，X軸向後旋轉（負值）；往右移，Y軸向右旋轉（正值）
        const rotateX = -percentY * MAX_ROTATION
        const rotateY = percentX * MAX_ROTATION

        // 變形
        card.style.transform = `rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`

        // 動態更新光斑位置與透明度
        const glareX = (x / rect.width) * 100
        const glareY = (y / rect.height) * 100

        glare.style.opacity = '1'
        glare.style.background = `radial-gradient(
        circle at ${glareX}% ${glareY}%,
        rgba(255, 255, 255, 0.45) 0%,
        rgba(255, 255, 255, 0.1) 35%,
        rgba(255, 255, 255, 0) 70%
        )`
    })

    // 滑鼠移出時平滑歸位
    card.addEventListener('mouseleave', () => {
        card.style.transition = 'transform 0.5s cubic-bezier(0.25, 1, 0.5, 1), box-shadow 0.5s ease'
        card.style.transform = 'rotateX(0deg) rotateY(0deg)'
        glare.style.opacity = '0'
    })

    // 滑鼠移入時移除回彈延遲，保持即時跟隨
    card.addEventListener('mouseenter', () => {
        card.style.transition = 'none'
    })
}

initBadgeEffect()