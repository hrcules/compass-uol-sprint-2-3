const { S3Client, PutObjectCommand } = require("@aws-sdk/client-s3");

const s3Client = new S3Client({ region: process.env.AWS_REGION });

async function uploadFeedToS3(jsonString) {
  const command = new PutObjectCommand({
    Bucket: process.env.BUCKET_NAME,
    Key: "feed.json",
    Body: jsonString,
    ContentType: "application/json",
  });

  const response = await s3Client.send(command);
  return response;
}

module.exports = {
  uploadFeedToS3,
};