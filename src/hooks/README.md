# useFormRequest Hook

A reusable hook for handling form submissions with file uploads. This hook provides comprehensive file validation, upload functionality, and form submission with proper error handling.

## Features

- ✅ File validation (size, type, name)
- ✅ Automatic file upload with fallback method
- ✅ Form submission with error handling
- ✅ Customizable file validation rules
- ✅ Loading states
- ✅ Success/error messages
- ✅ File type restrictions
- ✅ Debug logging

## Usage

### Basic Usage

```tsx
import { useFormRequest } from "@/hooks/useFormRequest";

const MyComponent = () => {
  const {
    uploadFile,
    submitForm,
    fileName,
    isPending,
    clearFile,
    getFileAcceptTypes,
  } = useFormRequest({
    endpoint: "/api/forms",
    successMessage: "Form submitted successfully!",
  });

  const handleFileChange = async (event: any) => {
    const file = event.target.files[0];
    const result = await uploadFile(file);
    
    if (result.success) {
      console.log("File uploaded:", result.url);
    }
  };

  const handleSubmit = async (formData: any) => {
    const result = await submitForm(formData);
    if (result.success) {
      // Handle success
    }
  };

  return (
    <div>
      <input
        type="file"
        onChange={handleFileChange}
        accept={getFileAcceptTypes()}
      />
      {fileName && <p>Selected: {fileName}</p>}
      {isPending && <p>Uploading...</p>}
    </div>
  );
};
```

### Custom File Validation

```tsx
const {
  uploadFile,
  submitForm,
} = useFormRequest({
  endpoint: "/api/forms",
  fileValidation: {
    maxSize: 5 * 1024 * 1024, // 5MB
    allowedTypes: [
      "application/pdf",
      "image/jpeg",
      "image/png",
    ],
    allowMultiple: false,
  },
  onSuccess: (response) => {
    console.log("Success:", response);
  },
  onError: (error) => {
    console.error("Error:", error);
  },
});
```

### With Form Integration

```tsx
import { Form } from "antd";
import { useFormRequest } from "@/hooks/useFormRequest";

const FormComponent = () => {
  const [form] = Form.useForm();
  
  const {
    uploadFile,
    submitForm,
    fileName,
    isPending,
    clearFile,
  } = useFormRequest({
    endpoint: "/api/forms",
    onSuccess: () => {
      form.resetFields();
      clearFile();
    },
  });

  const handleFileChange = async (event: any) => {
    const file = event.target.files[0];
    const result = await uploadFile(file);
    
    if (result.success && result.url) {
      form.setFieldValue("fileUrl", result.url);
    }
  };

  const onFinish = async (values: any) => {
    const result = await submitForm(values);
    if (result.success) {
      // Form submitted successfully
    }
  };

  return (
    <Form form={form} onFinish={onFinish}>
      <input
        type="file"
        onChange={handleFileChange}
        accept={getFileAcceptTypes()}
      />
      {/* Other form fields */}
    </Form>
  );
};
```

## API Reference

### Options

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `endpoint` | `string` | - | API endpoint for form submission |
| `fileValidation` | `FileValidationOptions` | See below | File validation rules |
| `onSuccess` | `(response: any) => void` | - | Success callback |
| `onError` | `(error: any) => void` | - | Error callback |
| `successMessage` | `string` | - | Custom success message |
| `errorMessage` | `string` | - | Custom error message |

### FileValidationOptions

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `maxSize` | `number` | `10 * 1024 * 1024` | Maximum file size in bytes |
| `allowedTypes` | `string[]` | See below | Allowed MIME types |
| `allowMultiple` | `boolean` | `false` | Allow multiple file selection |

### Default Allowed Types

- `application/pdf`
- `application/msword`
- `application/vnd.openxmlformats-officedocument.wordprocessingml.document`
- `application/vnd.ms-excel`
- `application/vnd.openxmlformats-officedocument.spreadsheetml.sheet`
- `image/jpeg`
- `image/jpg`
- `image/png`
- `image/gif`
- `text/plain`

### Returned Values

| Property | Type | Description |
|----------|------|-------------|
| `isUploading` | `boolean` | Upload loading state |
| `isPending` | `boolean` | Mutation pending state |
| `uploadedFileUrl` | `string` | URL of uploaded file |
| `fileName` | `string` | Name of uploaded file |
| `uploadFile` | `(file: File) => Promise<{success: boolean, url?: string, error?: string}>` | Upload function |
| `submitForm` | `(formData: any) => Promise<{success: boolean, data?: any, error?: string}>` | Form submission function |
| `clearFile` | `() => void` | Clear file state |
| `validateFile` | `(file: File) => {isValid: boolean, error?: string}` | File validation function |
| `getFileAcceptTypes` | `() => string` | Get file accept attribute string |

## Error Handling

The hook provides comprehensive error handling:

1. **File Validation Errors**: Size, type, and name validation
2. **Upload Errors**: Network issues, server errors
3. **Fallback Upload**: Automatic retry with different method
4. **Form Submission Errors**: API errors, validation errors

All errors are logged to console and displayed to users via Ant Design's message system. 