import { Formik } from 'formik';
import { Form, DatePicker, Input, Button } from 'antd';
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
        <Form
          layout="vertical"
          onFinish={handleSubmit}
          className="w-full px-4"
        >
          <Form.Item
            label="Title"
            validateStatus={errors.title && touched.title ? 'error' : ''}
            help={errors.title && touched.title ? errors.title : ''}
          >
            <Input
              name="title"
              value={values.title}
              onChange={handleChange}
              onBlur={handleBlur}
            />
          </Form.Item>

          <Form.Item
            label="Rupees"
            validateStatus={errors.cost && touched.cost ? 'error' : ''}
            help={errors.cost && touched.cost ? errors.cost : ''}
          >
            <Input
              type="number"
              name="cost"
              value={values.cost}
              onChange={handleChange}
              onBlur={handleBlur}
            />
          </Form.Item>

          <Form.Item
            label="Date"
            validateStatus={errors.date && touched.date ? 'error' : ''}
            help={errors.date && touched.date ? errors.date : ''}
          >
            <DatePicker
              style={{ width: '100%' }}
              name="date"
              value={values.date ? dayjs(values.date) : null}
              onChange={(date) =>
                setFieldValue('date', new Date(date as any).toDateString())
              }
              onBlur={handleBlur}
              disabledDate={(current) => current && current > dayjs().endOf('day')}
            />
          </Form.Item>

          <span className="my-8 items-center justify-center flex w-full">
            <Button
              loading={loading}
              className="loginBtn w-full"
              type="primary"
              htmlType="submit"
              disabled={isSubmitting}
            >
              Submit
            </Button>
          </span>
        </Form>
      )}
    </Formik>
  );
};

export default ExpenseForm;
