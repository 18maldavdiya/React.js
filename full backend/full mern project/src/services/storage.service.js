
const ImageKit = require('@imagekit/nodejs');

const imageKit = new ImageKit({
    // Directly provide your NEW ImageKit private key
    privateKey: "IMAGEKIT_PRIVATE_KEY"
});

// Function to upload image using Buffer
async function uploadFile(buffer) {

    // Convert Buffer into Base64 string
    const result = await imageKit.files.upload({
        file: buffer.toString("base64"),
        fileName: `image-${Date.now()}.jpg`
    });

    // Return uploaded image details
    return result;
}

module.exports = uploadFile;
