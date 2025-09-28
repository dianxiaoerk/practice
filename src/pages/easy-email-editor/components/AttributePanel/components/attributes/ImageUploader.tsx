import { FC, useRef } from 'react';
import { Button } from '@arco-design/web-react';
import styles from '../index.less';

export interface ImageUploaderProps {
  value?: string;
  onChange?: (value: string) => void;
  onBlur?: (value: string) => void;
  label?: string;
  helpText?: string;
}

export const ImageUploader: FC<ImageUploaderProps> = ({
  value = '',
  onChange,
  onBlur,
  label = 'Image',
  helpText = 'The image suffix should be .jpg, jpeg, png, gif, etc. Otherwise, the picture may not be displayed normally.',
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // For demo purposes, we'll use a placeholder URL
      // In a real implementation, you would upload the file and get a URL
      const reader = new FileReader();
      reader.onload = () => {
        const result = reader.result as string;
        onChange?.(result);
        onBlur?.(result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUrlChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange?.(e.target.value);
  };

  const handleUrlBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    onBlur?.(e.target.value);
  };

  return (
    <div className={styles.imageUploadWrapper}>
      <label className={styles.attributeLabel}>{label}</label>

      {/* Image preview */}
      {value && (
        <div style={{ marginBottom: '8px' }}>
          <img
            src={value}
            alt="Preview"
            className={styles.imagePreview}
            onError={(e) => {
              // Hide broken images
              (e.target as HTMLImageElement).style.display = 'none';
            }}
          />
        </div>
      )}

      {/* URL input */}
      <input
        type="url"
        value={value}
        onChange={handleUrlChange}
        onBlur={handleUrlBlur}
        placeholder="https://example.com/image.jpg"
        className={styles.imageUrlInput}
      />

      {/* File upload button */}
      <Button type="outline" size="small" onClick={() => fileInputRef.current?.click()} className={styles.uploadButton}>
        Upload Image
      </Button>

      <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileSelect} style={{ display: 'none' }} />

      {/* Help text */}
      {helpText && <div className={styles.helpText}>{helpText}</div>}
    </div>
  );
};
