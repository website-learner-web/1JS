/* gallery.js */

function upDate(previewPic) {
    // Get the div with id="image"
    let imageDiv = document.getElementById("image");
    
    // 1) Set the background image to the hovered image's source
    imageDiv.style.backgroundImage = "url('" + previewPic.src + "')";
    
    // 2) Change the text to the alt text of the image
    imageDiv.innerHTML = previewPic.alt;
}

function unDo() {
    // Get the div with id="image"
    let imageDiv = document.getElementById("image");
    
    // 1) Reset the background image back to none
    imageDiv.style.backgroundImage = "url('')";
    
    // 2) Reset the text back to the original text
    imageDiv.innerHTML = "Hover over an image below to display here.";
}
