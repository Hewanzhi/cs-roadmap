/**
 * CS 学习路线规划器 — 前端交互逻辑
 */

document.addEventListener('DOMContentLoaded', function () {
    initCardSelects();
    initSmoothScroll();
});

/**
 * 初始化卡片选择器交互
 * 为所有 card-select 容器添加点击边框高亮效果
 */
function initCardSelects() {
    const cardSelects = document.querySelectorAll('.card-select');

    cardSelects.forEach(function (container) {
        const inputs = container.querySelectorAll('input');

        inputs.forEach(function (input) {
            input.addEventListener('change', function () {
                // 如果是 radio 类型，清除同组其他卡片的选中状态视觉效果
                if (input.type === 'radio') {
                    const allInputs = container.querySelectorAll('input[type="radio"]');
                    allInputs.forEach(function (radio) {
                        const cardContent = radio.closest('.card-option').querySelector('.card-content');
                        if (cardContent) {
                            cardContent.style.transform = '';
                        }
                    });
                }

                // 为当前选中的卡片添加轻微动画
                const cardContent = input.closest('.card-option').querySelector('.card-content');
                if (cardContent && input.checked) {
                    cardContent.style.transform = 'scale(1.02)';
                    setTimeout(function () {
                        cardContent.style.transform = '';
                    }, 200);
                }
            });
        });
    });
}

/**
 * 平滑滚动到指定元素
 */
function initSmoothScroll() {
    // 为所有带有 href="#..." 的锚点添加平滑滚动
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            var target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
}

/**
 * 表单验证
 * 确保至少选择一个兴趣方向
 */
function validateForm() {
    var interests = document.querySelectorAll('input[name="interests"]:checked');
    var errorEl = document.getElementById('interests-error');

    if (interests.length === 0) {
        if (errorEl) {
            errorEl.style.display = 'block';
            // 滚动到错误提示处
            errorEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        return false;
    }

    if (errorEl) {
        errorEl.style.display = 'none';
    }
    return true;
}

/**
 * 打印当前页面的推荐结果
 */
window.printResult = function () {
    window.print();
};
