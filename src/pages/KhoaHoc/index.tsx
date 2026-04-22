import React, { useState, useEffect } from 'react';
import { Table, Button, Space, Modal, Form, message } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import type { KhóaHọc } from '@/models/khoahoc/khoaHoc';
import * as khoaHocService from '@/services/KhoaHoc/khoaHoc';
import FormKhoaHoc from './FormKhoaHoc';

const KhóaHọcPage: React.FC = () => {
  const [data, setData] = useState<KhóaHọc[]>([]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingRecord, setEditingRecord] = useState<KhóaHọc | null>(null);
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  // Load dữ liệu khi component mount
  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    setLoading(true);
    try {
      const list = khoaHocService.getKhóaHọcList();
      setData(list);
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = () => {
    setEditingRecord(null);
    form.resetFields();
    setIsModalVisible(true);
  };

  const handleEdit = (record: KhóaHọc) => {
    setEditingRecord(record);
    form.setFieldsValue(record);
    setIsModalVisible(true);
  };

  const handleDelete = (id: string) => {
    Modal.confirm({
      title: 'Xác nhận xóa',
      content: 'Bạn có chắc chắn muốn xóa khóa học này?',
      okText: 'Xóa',
      cancelText: 'Hủy',
      onOk() {
        try {
          khoaHocService.deleteKhóaHọc(id);
          loadData();
          message.success('Xóa khóa học thành công');
        } catch (error) {
          message.error('Xóa khóa học thất bại');
        }
      },
    });
  };

  const handleSubmit = (values: any) => {
    try {
      if (editingRecord) {
        // Cập nhật
        khoaHocService.updateKhóaHọc(editingRecord.id, {
          id: editingRecord.id,
          ...values,
        });
        message.success('Cập nhật khóa học thành công');
      } else {
        // Thêm mới
        const newKhóaHọc: KhóaHọc = {
          id: Date.now().toString(),
          ...values,
        };
        khoaHocService.addKhóaHọc(newKhóaHọc);
        message.success('Thêm khóa học thành công');
      }
      loadData();
      setIsModalVisible(false);
    } catch (error) {
      message.error('Lỗi khi lưu khóa học');
    }
  };

  const columns = [
    {
      title: 'Tên khóa học',
      dataIndex: 'tenKhóaHọc',
      key: 'tenKhóaHọc',
      width: 200,
    },
    {
      title: 'Giảng viên',
      dataIndex: 'giảngViên',
      key: 'giảngViên',
      width: 150,
    },
    {
      title: 'Số lượng học viên',
      dataIndex: 'sốLượngHọcViên',
      key: 'sốLượngHọcViên',
      width: 150,
    },
    {
      title: 'Trạng thái khóa học',
      dataIndex: 'trạngTháiKhóaHọc',
      key: 'trạngTháiKhóaHọc',
      width: 150,
    },
    {
      title: 'Trạng thái',
      dataIndex: 'trạngThái',
      key: 'trạngThái',
      width: 120,
    },
    {
      title: 'Hành động',
      key: 'action',
      width: 150,
      fixed: 'right' as const,
      render: (_: any, record: KhóaHọc) => (
        <Space>
          <Button
            type="primary"
            size="small"
            icon={<EditOutlined />}
            onClick={() => handleEdit(record)}
          >
            Sửa
          </Button>
          <Button
            danger
            size="small"
            icon={<DeleteOutlined />}
            onClick={() => handleDelete(record.id)}
          >
            Xóa
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <div style={{ padding: '20px' }}>
      <div style={{ marginBottom: '20px' }}>
        <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>
          Thêm khóa học
        </Button>
      </div>
      <Table
        columns={columns}
        dataSource={data}
        rowKey="id"
        loading={loading}
        pagination={{ pageSize: 10 }}
        scroll={{ x: 1200 }}
      />
      <FormKhoaHoc
        open={isModalVisible}
        onCancel={() => setIsModalVisible(false)}
        onSubmit={handleSubmit}
        form={form}
        isEditing={!!editingRecord}
      />
    </div>
  );
};

export default KhóaHọcPage;