import { Formik } from 'formik';
import { Form, DatePicker, Input } from 'antd';
import { FileTextOutlined, PlusOutlined } from '@ant-design/icons';
import * as Yup from 'yup';
import dayjs from 'dayjs';
import { ExpenseFormValues } from '../../types';

interface ExpenseFormProps {
  onSubmit: (values: ExpenseFormValues) => Promise<void>;
  loading?: boolean;
}

const ExpenseForm = ({ onSubmit, loading = false }: ExpenseFormProps) => {
  const initialValues: ExpenseFormValues = {
    title: '',
    cost: 0,
    date: new Date().toDateString(),
  };

  const validationSchema = Yup.object().shape({
    cost: Yup.number().min(1).required('Cost is required'),
    date: Yup.string().required('Date is required'),
    title: Yup.string().required('Title is required'),
  });

  const labelClassName = 'text-slate-400 font-semibold';

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={onSubmit}
    >
      {({
        values,
        errors,
        touched,
        handleChange,
        handleBlur,
        handleSubmit,
        isSubmitting,
        setFieldValue,
      }) => (
        <div className="w-full max-w-2xl animate-slide-up">
          <div className="card-modern p-8">
            <Form
              layout="vertical"
              onFinish={handleSubmit}
              className="w-full"
            >
              <Form.Item
                label={<span className={labelClassName}>Title</span>}
                validateStatus={errors.title && touched.title ? 'error' : ''}
                help={errors.title && touched.title ? errors.title : ''}
              >
                <Input
                  size="large"
                  className="w-full text-lg h-[56px] rounded-2xl"
                  name="title"
                  value={values.title}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="Enter expense title..."
                  prefix={<FileTextOutlined className="text-slate-400" />}
                />
              </Form.Item>

              <Form.Item
                label={<span className={labelClassName}>Rupees</span>}
                validateStatus={errors.cost && touched.cost ? 'error' : ''}
                help={errors.cost && touched.cost ? errors.cost : ''}
              >
                <Input
                  size="large"
                  className="w-full text-lg h-[56px] rounded-2xl"
                  type="number"
                  name="cost"
                  value={values.cost}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="Enter amount..."
                  prefix={<span className="text-slate-400 mr-1">Rs.</span>}
                />
              </Form.Item>

              <Form.Item
                label={<span className={labelClassName}>Date</span>}
                validateStatus={errors.date && touched.date ? 'error' : ''}
                help={errors.date && touched.date ? errors.date : ''}
              >
                <DatePicker
                  size="large"
                  className="w-full text-lg h-[56px] rounded-2xl"
                  name="date"
                  value={values.date ? dayjs(values.date) : null}
                  onChange={(date) =>
                    setFieldValue('date', new Date(date as any).toDateString())
                  }
                  onBlur={handleBlur}
                  disabledDate={(current) => current && current > dayjs().endOf('day')}
                />
              </Form.Item>

              <span className="mt-4 items-center justify-center flex w-full">
                <button
                  style={{ background: 'linear-gradient(to right, #06b6d4, #8b5cf6)' }}
                  type="submit"
                  className="btn-pill w-full text-white px-8 h-[56px] flex items-center justify-center gap-2 m-0"
                  disabled={loading || isSubmitting}
                >
                  <PlusOutlined />
                  Add
                </button>
              </span>
            </Form>
          </div>
        </div>
      )}
    </Formik>
  );
};

export default ExpenseForm;
