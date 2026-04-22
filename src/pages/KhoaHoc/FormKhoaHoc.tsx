import React from 'react';
import { Modal, Form, Input, Select, InputNumber } from 'antd';
import type { FormInstance } from 'antd';

interface FormKhoaHocProps {
  open: boolean;
  onCancel: () => void;
  onSubmit: (values: any) => void;
  form: FormInstance;
  isEditing: boolean;
}

const FormKhoaHoc: React.FC<FormKhoaHocProps> = ({
  open,
  onCancel,
  onSubmit,
  form,
  isEditing,
}) => {
  return (
    <Modal
      title={isEditing ? 'Chỉnh sửa khóa học' : 'Thêm khóa học mới'}
      visible={open}
      onOk={() => form.submit()}
      onCancel={onCancel}
      okText="Lưu"
      cancelText="Hủy"
      width={600}
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={onSubmit}
      >
        <Form.Item
          name="tenKhóaHọc"
          label="Tên khóa học"
          rules={[
            { required: true, message: 'Vui lòng nhập tên khóa học' },
            { min: 3, message: 'Tên khóa học phải có ít nhất 3 ký tự' },
          ]}
        >
          <Input placeholder="Nhập tên khóa học" />
        </Form.Item>

        <Form.Item
          name="giảngViên"
          label="Giảng viên"
          rules={[{ required: true, message: 'Vui lòng nhập tên giảng viên' }]}
        >
          <Input placeholder="Nhập tên giảng viên" />
        </Form.Item>

        <Form.Item
          name="sốLượngHọcViên"
          label="Số lượng học viên"
          rules={[{ required: true, message: 'Vui lòng nhập số lượng học viên' }]}
        >
          <InputNumber min={0} placeholder="Nhập số lượng" style={{ width: '100%' }} />
        </Form.Item>

        <Form.Item
          name="trạngTháiKhóaHọc"
          label="Trạng thái khóa học"
          rules={[{ required: true, message: 'Vui lòng chọn trạng thái' }]}
        >
          <Select placeholder="Chọn trạng thái khóa học">
            <Select.Option value="Đang mở">Đang mở</Select.Option>
            <Select.Option value="Tạm dừng">Tạm dừng</Select.Option>
            <Select.Option value="Đã kết thúc">Đã kết thúc</Select.Option>
          </Select>
        </Form.Item>

        <Form.Item
          name="trạngThái"
          label="Trạng thái hoạt động"
          rules={[{ required: true, message: 'Vui lòng chọn trạng thái' }]}
        >
          <Select placeholder="Chọn trạng thái">
            <Select.Option value="Hoạt động">Hoạt động</Select.Option>
            <Select.Option value="Không hoạt động">Không hoạt động</Select.Option>
          </Select>
        </Form.Item>

        <Form.Item
          name="moTaKhóaHọc"
          label="Mô tả khóa học"
          rules={[{ required: true, message: 'Vui lòng nhập mô tả' }]}
        >
          <Input.TextArea rows={4} placeholder="Nhập mô tả chi tiết về khóa học" />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default FormKhoaHoc;