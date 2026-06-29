import { S3Client, PutObjectCommand, GetObjectCommand, DeleteObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import { randomUUID } from 'crypto';
import path from 'path';
import { env } from './env.js';

export const s3 = new S3Client({ region: env.awsRegion });

export const uploadToS3 = async (file) => {
  const ext = path.extname(file.originalname).toLowerCase();
  const key = `photos/${Date.now()}-${randomUUID()}${ext}`;
  await s3.send(new PutObjectCommand({
    Bucket: env.s3Bucket,
    Key: key,
    Body: file.buffer,
    ContentType: file.mimetype
  }));
  return key;
};

export const getPresignedUrl = (key) =>
  getSignedUrl(s3, new GetObjectCommand({ Bucket: env.s3Bucket, Key: key }), { expiresIn: env.presignedExpiresIn });

export const deleteFromS3 = async (key) => {
  if (!key) return;
  await s3.send(new DeleteObjectCommand({ Bucket: env.s3Bucket, Key: key }));
};