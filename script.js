// 触发文件选择框点击
function triggerUpload(inputId) {
    document.getElementById(inputId).click();
}

// 图片预览逻辑
function previewImage(input, imgId) {
    if (input.files && input.files[0]) {
        var reader = new FileReader();

        reader.onload = function(e) {
            var imgElement = document.getElementById(imgId);
            imgElement.src = e.target.result;
            imgElement.style.display = 'block'; // 显示图片
        }

        reader.readAsDataURL(input.files[0]);
    }
}