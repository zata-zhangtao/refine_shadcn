import { LockOutlined, NotificationOutlined, SaveOutlined, SettingOutlined } from "@ant-design/icons";
import { useCan } from "@refinedev/core";
import {
  Alert,
  App as AntdApp,
  Button,
  Card,
  Col,
  Divider,
  Form,
  Input,
  Row,
  Select,
  Space,
  Switch,
  Typography,
} from "antd";

const { Title, Text } = Typography;

export function AntdSettingsPage() {
  const { message } = AntdApp.useApp();
  const { data: customerDeleteAccess } = useCan({
    resource: "customers",
    action: "delete",
  });
  const { data: knowledgeDeleteAccess } = useCan({
    resource: "knowledge",
    action: "delete",
  });

  return (
    <Space direction="vertical" size={16} style={{ display: "flex" }}>
      <Card>
        <Space direction="vertical" size={8}>
          <Title level={2} style={{ margin: 0 }}>
            System settings
          </Title>
          <Text type="secondary">
            Queue routing, policy defaults, and governance flags for the enterprise suite.
          </Text>
        </Space>
      </Card>

      <Row gutter={[16, 16]}>
        <Col xs={24} xl={12}>
          <Card title={<Space><SettingOutlined /> Queue routing</Space>}>
            <Form
              layout="vertical"
              initialValues={{
                escalationOwner: "Aria Liu",
                slaThreshold: "15",
                autoPromoteBilling: true,
                allowAiDrafts: true,
              }}
              onFinish={() => message.success("Queue routing settings saved")}
            >
              <Form.Item label="Default escalation owner" name="escalationOwner">
                <Select
                  options={[
                    { label: "Aria Liu", value: "Aria Liu" },
                    { label: "Maya Chen", value: "Maya Chen" },
                    { label: "Ivy Lin", value: "Ivy Lin" },
                  ]}
                />
              </Form.Item>
              <Form.Item label="SLA threshold (minutes)" name="slaThreshold">
                <Input />
              </Form.Item>
              <Form.Item label="Auto-promote critical billing anomalies" name="autoPromoteBilling" valuePropName="checked">
                <Switch />
              </Form.Item>
              <Form.Item label="Allow AI draft responses" name="allowAiDrafts" valuePropName="checked">
                <Switch />
              </Form.Item>
              <Button htmlType="submit" type="primary" icon={<SaveOutlined />}>
                Save routing policy
              </Button>
            </Form>
          </Card>
        </Col>

        <Col xs={24} xl={12}>
          <Card title={<Space><NotificationOutlined /> Alerting and review</Space>}>
            <Form
              layout="vertical"
              initialValues={{
                audience: "ops-leads@opsatlas.dev, exec-reviews@opsatlas.dev",
                reviewPrompt:
                  "Summarize renewal risk, automation degradation, and staffing pressure in one operating brief.",
                escalateCritical: true,
              }}
              onFinish={() => message.success("Alerting configuration saved")}
            >
              <Form.Item label="Daily digest audience" name="audience">
                <Input />
              </Form.Item>
              <Form.Item label="Review summary prompt" name="reviewPrompt">
                <Input.TextArea rows={6} />
              </Form.Item>
              <Form.Item label="Escalate critical alerts to exec channel" name="escalateCritical" valuePropName="checked">
                <Switch />
              </Form.Item>
              <Button htmlType="submit" type="primary" icon={<SaveOutlined />}>
                Save alerting profile
              </Button>
            </Form>
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]}>
        <Col xs={24} xl={12}>
          <Card title="Editorial defaults">
            <Form
              layout="vertical"
              initialValues={{
                locale: "en-US",
                workflowNotes: "All billing-impacting content requires Finance Ops review before publication.",
              }}
              onFinish={() => message.success("Editorial defaults saved")}
            >
              <Form.Item label="Default locale" name="locale">
                <Select
                  options={[
                    { label: "en-US", value: "en-US" },
                    { label: "zh-CN", value: "zh-CN" },
                    { label: "ja-JP", value: "ja-JP" },
                  ]}
                />
              </Form.Item>
              <Form.Item label="Draft workflow notes" name="workflowNotes">
                <Input.TextArea rows={6} />
              </Form.Item>
              <Button htmlType="submit" type="primary" icon={<SaveOutlined />}>
                Save editorial defaults
              </Button>
            </Form>
          </Card>
        </Col>

        <Col xs={24} xl={12}>
          <Card title={<Space><LockOutlined /> Governance</Space>}>
            <Space direction="vertical" size={12} style={{ display: "flex" }}>
              <Alert
                type="info"
                showIcon
                message="Shared ACL policies"
                description="These restrictions come from the shared Refine access-control provider, not from this page alone."
              />
              <Card size="small">
                <Text strong>Customer deletion</Text>
                <Divider style={{ margin: "12px 0" }} />
                <Text type="secondary">{customerDeleteAccess?.reason ?? "No policy reason available."}</Text>
              </Card>
              <Card size="small">
                <Text strong>Knowledge deletion</Text>
                <Divider style={{ margin: "12px 0" }} />
                <Text type="secondary">{knowledgeDeleteAccess?.reason ?? "No policy reason available."}</Text>
              </Card>
              <Button type="primary" icon={<SaveOutlined />} onClick={() => message.success("Governance posture acknowledged")}>
                Acknowledge governance posture
              </Button>
            </Space>
          </Card>
        </Col>
      </Row>
    </Space>
  );
}
