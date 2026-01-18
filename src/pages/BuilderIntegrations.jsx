import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API_BASE_URL from '../config/api';
import {
  AppShell,
  Container,
  Stack,
  Group,
  Button,
  Text,
  Title,
  Card,
  Badge,
  ActionIcon,
  Switch,
  TextInput,
  Textarea,
  Select,
  Modal,
  Table,
  Alert,
  Paper,
  Tabs,
  Checkbox,
  JsonInput,
  Code,
  Grid,
  Divider,
  PasswordInput,
} from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { notifications } from '@mantine/notifications';
import {
  IconChevronLeft,
  IconPlug,
  IconBrandMeta,
  IconBrandGoogle,
  IconWebhook,
  IconApi,
  IconCreditCard,
  IconSettings,
  IconCheck,
  IconAlertCircle,
  IconTrash,
  IconPlayerPlay,
  IconPlus,
  IconX,
} from '@tabler/icons-react';

export default function BuilderIntegrations() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [integrations, setIntegrations] = useState([]);
  const [modalOpened, { open: openModal, close: closeModal }] = useDisclosure(false);
  const [testModalOpened, { open: openTestModal, close: closeTestModal }] = useDisclosure(false);
  const [currentIntegration, setCurrentIntegration] = useState(null);
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState(null);

  const INTEGRATION_TYPES = [
    {
      id: 'payment-integration',
      name: 'Integration de Pagamento',
      icon: IconCreditCard,
      color: 'blue',
      description: 'Processe pagamentos de forma segura'
    },
    {
      id: 'meta-pixel',
      name: 'Pixel Meta',
      icon: IconBrandMeta,
      color: 'indigo',
      description: 'Rastreie conversões no Facebook e Instagram'
    },
    {
      id: 'google-analytics',
      name: 'Google Analytics',
      icon: IconBrandGoogle,
      color: 'orange',
      description: 'Acompanhe comportamento dos usuários'
    },
    {
      id: 'webhook',
      name: 'Webhook Personalizado',
      icon: IconWebhook,
      color: 'violet',
      description: 'Envie dados para qualquer endpoint'
    },
    {
      id: 'api',
      name: 'API Externa',
      icon: IconApi,
      color: 'teal',
      description: 'Integre com qualquer API REST'
    },
  ];

  const AVAILABLE_FIELDS = [
    { value: 'customer.name', label: 'Nome do Cliente' },
    { value: 'customer.email', label: 'E-mail do Cliente' },
    { value: 'customer.phone', label: 'Telefone do Cliente' },
    { value: 'customer.cpf', label: 'CPF do Cliente' },
    { value: 'order.id', label: 'ID do Pedido' },
    { value: 'order.total', label: 'Valor Total' },
    { value: 'order.created_at', label: 'Data de Criação' },
    { value: 'payment.method', label: 'Método de Pagamento' },
    { value: 'payment.status', label: 'Status do Pagamento' },
    { value: 'checkout.id', label: 'ID do Checkout' },
    { value: 'checkout.slug', label: 'Slug do Checkout' },
  ];

  useEffect(() => {
    if (id && id !== 'new') {
      loadIntegrations();
    } else {
      setLoading(false);
    }
  }, [id]);

  const loadIntegrations = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/integrations/${id}`);
      const data = await response.json();
      
      if (data.success) {
        setIntegrations(data.integrations || []);
      }
    } catch (error) {
      notifications.show({
        title: 'Erro',
        message: 'Não foi possível carregar os integrations',
        color: 'red',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleCreateIntegration = (type) => {
    const typeInfo = INTEGRATION_TYPES.find(t => t.id === type);
    
    setCurrentIntegration({
      id: Date.now().toString(),
      name: typeInfo.name,
      type: type,
      enabled: false,
      config: {
        url: '',
        method: 'POST',
        headers: new Map(),
        authType: 'none',
        authToken: '',
        bodyTemplate: '{}',
        fieldMapping: [],
        triggers: {
          checkoutStarted: false,
          stepCompleted: false,
          paymentCreated: false,
          paymentApproved: true,
          paymentRejected: false,
        },
        pixelId: '',
        measurementId: '',
      }
    });
    
    openModal();
  };

  const handleEditIntegration = (integration) => {
    setCurrentIntegration({
      ...integration,
      config: {
        ...integration.config,
        headers: new Map(Object.entries(integration.config.headers || {})),
      }
    });
    openModal();
  };

  const handleSaveIntegration = async () => {
    try {
      const payload = {
        ...currentIntegration,
        config: {
          ...currentIntegration.config,
          headers: Object.fromEntries(currentIntegration.config.headers),
        }
      };

      const response = await fetch(`${API_BASE_URL}/api/integrations/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (data.success) {
        notifications.show({
          title: 'Sucesso',
          message: 'Integration salvo com sucesso',
          color: 'green',
          icon: <IconCheck size={18} />,
        });
        closeModal();
        loadIntegrations();
      }
    } catch (error) {
      notifications.show({
        title: 'Erro',
        message: 'Não foi possível salvar o integration',
        color: 'red',
      });
    }
  };

  const handleDeleteIntegration = async (integrationId) => {
    if (!confirm('Tem certeza que deseja excluir este integration?')) return;

    try {
      const response = await fetch(`${API_BASE_URL}/api/integrations/${id}/${integrationId}`, {
        method: 'DELETE',
      });

      const data = await response.json();

      if (data.success) {
        notifications.show({
          title: 'Sucesso',
          message: 'Integration removido',
          color: 'green',
        });
        loadIntegrations();
      }
    } catch (error) {
      notifications.show({
        title: 'Erro',
        message: 'Não foi possível remover o integration',
        color: 'red',
      });
    }
  };

  const handleToggleIntegration = async (integration) => {
    const updated = { ...integration, enabled: !integration.enabled };
    
    try {
      const response = await fetch(`${API_BASE_URL}/api/integrations/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...updated,
          config: {
            ...updated.config,
            headers: Object.fromEntries(new Map(Object.entries(updated.config.headers || {}))),
          }
        }),
      });

      const data = await response.json();

      if (data.success) {
        loadIntegrations();
      }
    } catch (error) {
      notifications.show({
        title: 'Erro',
        message: 'Não foi possível atualizar o integration',
        color: 'red',
      });
    }
  };

  const handleTestIntegration = async () => {
    setTesting(true);
    setTestResult(null);

    try {
      const response = await fetch(`${API_BASE_URL}/api/integrations/test`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          url: currentIntegration.config.url,
          method: currentIntegration.config.method,
          headers: Object.fromEntries(currentIntegration.config.headers),
          authType: currentIntegration.config.authType,
          authToken: currentIntegration.config.authToken,
          bodyTemplate: currentIntegration.config.bodyTemplate,
        }),
      });

      const data = await response.json();
      setTestResult(data);

      if (data.success) {
        notifications.show({
          title: 'Teste Concluído',
          message: 'Integration testada com sucesso',
          color: 'green',
          icon: <IconCheck size={18} />,
        });
      } else {
        notifications.show({
          title: 'Teste Falhou',
          message: data.message || 'Erro ao testar integration',
          color: 'red',
          icon: <IconAlertCircle size={18} />,
        });
      }
    } catch (error) {
      notifications.show({
        title: 'Erro',
        message: 'Não foi possível executar o teste',
        color: 'red',
      });
    } finally {
      setTesting(false);
    }
  };

  const addHeader = () => {
    const headers = new Map(currentIntegration.config.headers);
    headers.set('', '');
    setCurrentIntegration({
      ...currentIntegration,
      config: { ...currentIntegration.config, headers }
    });
  };

  const updateHeader = (oldKey, newKey, value) => {
    const headers = new Map(currentIntegration.config.headers);
    if (oldKey !== newKey) {
      headers.delete(oldKey);
    }
    headers.set(newKey, value);
    setCurrentIntegration({
      ...currentIntegration,
      config: { ...currentIntegration.config, headers }
    });
  };

  const removeHeader = (key) => {
    const headers = new Map(currentIntegration.config.headers);
    headers.delete(key);
    setCurrentIntegration({
      ...currentIntegration,
      config: { ...currentIntegration.config, headers }
    });
  };

  const addFieldMapping = () => {
    setCurrentIntegration({
      ...currentIntegration,
      config: {
        ...currentIntegration.config,
        fieldMapping: [...currentIntegration.config.fieldMapping, { source: '', target: '' }]
      }
    });
  };

  const updateFieldMapping = (index, field, value) => {
    const mapping = [...currentIntegration.config.fieldMapping];
    mapping[index][field] = value;
    setCurrentIntegration({
      ...currentIntegration,
      config: { ...currentIntegration.config, fieldMapping: mapping }
    });
  };

  const removeFieldMapping = (index) => {
    const mapping = currentIntegration.config.fieldMapping.filter((_, i) => i !== index);
    setCurrentIntegration({
      ...currentIntegration,
      config: { ...currentIntegration.config, fieldMapping: mapping }
    });
  };

  if (loading) {
    return (
      <Container size="xl" p="xl">
        <Text>Carregando...</Text>
      </Container>
    );
  }

  const getIntegrationIcon = (type) => {
    const typeInfo = INTEGRATION_TYPES.find(t => t.id === type);
    return typeInfo ? typeInfo.icon : IconPlug;
  };

  const getIntegrationColor = (type) => {
    const typeInfo = INTEGRATION_TYPES.find(t => t.id === type);
    return typeInfo ? typeInfo.color : 'gray';
  };

  return (
    <AppShell padding={0}>
      <AppShell.Main style={{ background: '#F8F9FA' }}>
        <Container size="xl" p="xl">
          <Stack gap="xl">
            <Group justify="space-between">
              <Group>
                <ActionIcon variant="subtle" onClick={() => navigate('/builder')} size="lg">
                  <IconChevronLeft size={20} />
                </ActionIcon>
                <div>
                  <Title order={2}>Integrations</Title>
                  <Text size="sm" c="dimmed">
                    Configure integrations de pagamento, pixels e webhooks
                  </Text>
                </div>
              </Group>
            </Group>

            {integrations.length === 0 ? (
              <Paper p={60} withBorder radius="md">
                <Stack align="center" gap="lg">
                  <div
                    style={{
                      width: '80px',
                      height: '80px',
                      borderRadius: '40px',
                      background: 'var(--mantine-color-gray-1)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <IconPlug size={40} stroke={1.5} color="var(--mantine-color-gray-5)" />
                  </div>
                  <div style={{ textAlign: 'center' }}>
                    <Title order={3} mb="xs">
                      Nenhum integration configurado
                    </Title>
                    <Text c="dimmed" size="sm">
                      Conecte seu checkout com integrations e ferramentas externas
                    </Text>
                  </div>
                </Stack>
              </Paper>
            ) : (
              <Grid>
                {integrations.map((integration) => {
                  const Icon = getIntegrationIcon(integration.type);
                  const color = getIntegrationColor(integration.type);

                  return (
                    <Grid.Col key={integration.id} span={{ base: 12, sm: 6, lg: 4 }}>
                      <Card shadow="sm" padding="lg" radius="md" withBorder>
                        <Stack gap="md">
                          <Group justify="space-between">
                            <Group>
                              <div
                                style={{
                                  width: '40px',
                                  height: '40px',
                                  borderRadius: '8px',
                                  background: `var(--mantine-color-${color}-light)`,
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                }}
                              >
                                <Icon size={20} color={`var(--mantine-color-${color}-6)`} />
                              </div>
                              <div style={{ flex: 1 }}>
                                <Text fw={600} size="sm" lineClamp={1}>
                                  {integration.name}
                                </Text>
                                <Badge size="xs" color={color} variant="light">
                                  {INTEGRATION_TYPES.find(t => t.id === integration.type)?.name}
                                </Badge>
                              </div>
                            </Group>
                            <Switch
                              checked={integration.enabled}
                              onChange={() => handleToggleIntegration(integration)}
                              size="sm"
                            />
                          </Group>

                          <Divider />

                          <Group grow>
                            <Button
                              variant="light"
                              size="xs"
                              leftSection={<IconSettings size={14} />}
                              onClick={() => handleEditIntegration(integration)}
                            >
                              Configurar
                            </Button>
                            <ActionIcon
                              variant="light"
                              color="red"
                              size="lg"
                              onClick={() => handleDeleteIntegration(integration.id)}
                            >
                              <IconTrash size={16} />
                            </ActionIcon>
                          </Group>
                        </Stack>
                      </Card>
                    </Grid.Col>
                  );
                })}
              </Grid>
            )}

            <Divider label="Adicionar Novo Integration" labelPosition="center" />

            <Grid>
              {INTEGRATION_TYPES.map((type) => {
                const Icon = type.icon;

                return (
                  <Grid.Col key={type.id} span={{ base: 12, sm: 6, lg: 4 }}>
                    <Card
                      shadow="sm"
                      padding="lg"
                      radius="md"
                      withBorder
                      style={{ cursor: 'pointer', transition: 'transform 0.2s' }}
                      onClick={() => handleCreateIntegration(type.id)}
                    >
                      <Stack gap="md">
                        <Group>
                          <div
                            style={{
                              width: '48px',
                              height: '48px',
                              borderRadius: '12px',
                              background: `var(--mantine-color-${type.color}-light)`,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                            }}
                          >
                            <Icon size={24} color={`var(--mantine-color-${type.color}-6)`} />
                          </div>
                          <div style={{ flex: 1 }}>
                            <Text fw={600} mb={4}>
                              {type.name}
                            </Text>
                            <Text size="xs" c="dimmed">
                              {type.description}
                            </Text>
                          </div>
                        </Group>
                        <Button variant="light" color={type.color} fullWidth leftSection={<IconPlus size={16} />}>
                          Adicionar
                        </Button>
                      </Stack>
                    </Card>
                  </Grid.Col>
                );
              })}
            </Grid>
          </Stack>
        </Container>

        <Modal
          opened={modalOpened}
          onClose={closeModal}
          title={<Text fw={600} size="lg">Configurar Integration</Text>}
          size="xl"
        >
          {currentIntegration && (
            <Stack gap="lg">
              <TextInput
                label="Nome da Integration"
                placeholder="Ex: CRM Principal, Automação de E-mail"
                value={currentIntegration.name}
                onChange={(e) => setCurrentIntegration({ ...currentIntegration, name: e.target.value })}
                required
              />

              <Tabs defaultValue="config">
                <Tabs.List>
                  <Tabs.Tab value="config" leftSection={<IconSettings size={16} />}>
                    Configuração
                  </Tabs.Tab>
                  <Tabs.Tab value="triggers" leftSection={<IconWebhook size={16} />}>
                    Eventos
                  </Tabs.Tab>
                  <Tabs.Tab value="mapping" leftSection={<IconApi size={16} />}>
                    Mapeamento
                  </Tabs.Tab>
                </Tabs.List>

                <Tabs.Panel value="config" pt="md">
                  <Stack gap="md">
                    {(currentIntegration.type === 'api' || currentIntegration.type === 'webhook') && (
                      <>
                        <TextInput
                          label="URL da API"
                          placeholder="https://api.exemplo.com/webhook"
                          value={currentIntegration.config.url}
                          onChange={(e) => setCurrentIntegration({
                            ...currentIntegration,
                            config: { ...currentIntegration.config, url: e.target.value }
                          })}
                          required
                        />

                        <Select
                          label="Método HTTP"
                          value={currentIntegration.config.method}
                          onChange={(value) => setCurrentIntegration({
                            ...currentIntegration,
                            config: { ...currentIntegration.config, method: value }
                          })}
                          data={[
                            { value: 'POST', label: 'POST' },
                            { value: 'PUT', label: 'PUT' },
                            { value: 'PATCH', label: 'PATCH' },
                            { value: 'GET', label: 'GET' },
                            { value: 'DELETE', label: 'DELETE' },
                          ]}
                        />

                        <Select
                          label="Autenticação"
                          value={currentIntegration.config.authType}
                          onChange={(value) => setCurrentIntegration({
                            ...currentIntegration,
                            config: { ...currentIntegration.config, authType: value }
                          })}
                          data={[
                            { value: 'none', label: 'Nenhuma' },
                            { value: 'bearer', label: 'Bearer Token' },
                            { value: 'api-key', label: 'API Key' },
                          ]}
                        />

                        {currentIntegration.config.authType !== 'none' && (
                          <PasswordInput
                            label={currentIntegration.config.authType === 'bearer' ? 'Bearer Token' : 'API Key'}
                            placeholder="Cole seu token/chave aqui"
                            value={currentIntegration.config.authToken}
                            onChange={(e) => setCurrentIntegration({
                              ...currentIntegration,
                              config: { ...currentIntegration.config, authToken: e.target.value }
                            })}
                          />
                        )}

                        <div>
                          <Group justify="space-between" mb="xs">
                            <Text size="sm" fw={500}>Headers Personalizados</Text>
                            <Button size="xs" variant="light" onClick={addHeader} leftSection={<IconPlus size={14} />}>
                              Adicionar Header
                            </Button>
                          </Group>
                          <Stack gap="xs">
                            {Array.from(currentIntegration.config.headers.entries()).map(([key, value], index) => (
                              <Group key={index} gap="xs">
                                <TextInput
                                  placeholder="Key"
                                  value={key}
                                  onChange={(e) => updateHeader(key, e.target.value, value)}
                                  style={{ flex: 1 }}
                                />
                                <TextInput
                                  placeholder="Value"
                                  value={value}
                                  onChange={(e) => updateHeader(key, key, e.target.value)}
                                  style={{ flex: 1 }}
                                />
                                <ActionIcon color="red" onClick={() => removeHeader(key)}>
                                  <IconX size={16} />
                                </ActionIcon>
                              </Group>
                            ))}
                          </Stack>
                        </div>

                        <JsonInput
                          label="Body da Requisição (JSON)"
                          placeholder='{"customer": "{{customer.name}}", "email": "{{customer.email}}"}'
                          value={currentIntegration.config.bodyTemplate}
                          onChange={(value) => setCurrentIntegration({
                            ...currentIntegration,
                            config: { ...currentIntegration.config, bodyTemplate: value }
                          })}
                          minRows={6}
                          maxRows={12}
                          formatOnBlur
                          autosize
                        />

                        <Alert color="blue" icon={<IconAlertCircle size={16} />}>
                          <Text size="xs">
                            Use variáveis como: {`{{customer.name}}`}, {`{{customer.email}}`}, {`{{order.total}}`}
                          </Text>
                        </Alert>
                      </>
                    )}

                    {currentIntegration.type === 'meta-pixel' && (
                      <TextInput
                        label="Pixel ID"
                        placeholder="123456789012345"
                        value={currentIntegration.config.pixelId}
                        onChange={(e) => setCurrentIntegration({
                          ...currentIntegration,
                          config: { ...currentIntegration.config, pixelId: e.target.value }
                        })}
                      />
                    )}

                    {currentIntegration.type === 'google-analytics' && (
                      <TextInput
                        label="Measurement ID"
                        placeholder="G-XXXXXXXXXX"
                        value={currentIntegration.config.measurementId}
                        onChange={(e) => setCurrentIntegration({
                          ...currentIntegration,
                          config: { ...currentIntegration.config, measurementId: e.target.value }
                        })}
                      />
                    )}
                  </Stack>
                </Tabs.Panel>

                <Tabs.Panel value="triggers" pt="md">
                  <Stack gap="md">
                    <Text size="sm" c="dimmed">
                      Selecione quando esta integration deve ser acionada:
                    </Text>

                    <Checkbox
                      label="Checkout Iniciado"
                      description="Quando o usuário acessa a página de checkout"
                      checked={currentIntegration.config.triggers.checkoutStarted}
                      onChange={(e) => setCurrentIntegration({
                        ...currentIntegration,
                        config: {
                          ...currentIntegration.config,
                          triggers: { ...currentIntegration.config.triggers, checkoutStarted: e.target.checked }
                        }
                      })}
                    />

                    <Checkbox
                      label="Etapa Concluída"
                      description="Quando uma etapa do checkout é completada"
                      checked={currentIntegration.config.triggers.stepCompleted}
                      onChange={(e) => setCurrentIntegration({
                        ...currentIntegration,
                        config: {
                          ...currentIntegration.config,
                          triggers: { ...currentIntegration.config.triggers, stepCompleted: e.target.checked }
                        }
                      })}
                    />

                    <Checkbox
                      label="Pagamento Criado"
                      description="Quando um pagamento é criado (status: pendente)"
                      checked={currentIntegration.config.triggers.paymentCreated}
                      onChange={(e) => setCurrentIntegration({
                        ...currentIntegration,
                        config: {
                          ...currentIntegration.config,
                          triggers: { ...currentIntegration.config.triggers, paymentCreated: e.target.checked }
                        }
                      })}
                    />

                    <Checkbox
                      label="Pagamento Aprovado"
                      description="Quando um pagamento é aprovado com sucesso"
                      checked={currentIntegration.config.triggers.paymentApproved}
                      onChange={(e) => setCurrentIntegration({
                        ...currentIntegration,
                        config: {
                          ...currentIntegration.config,
                          triggers: { ...currentIntegration.config.triggers, paymentApproved: e.target.checked }
                        }
                      })}
                    />

                    <Checkbox
                      label="Pagamento Recusado"
                      description="Quando um pagamento é recusado"
                      checked={currentIntegration.config.triggers.paymentRejected}
                      onChange={(e) => setCurrentIntegration({
                        ...currentIntegration,
                        config: {
                          ...currentIntegration.config,
                          triggers: { ...currentIntegration.config.triggers, paymentRejected: e.target.checked }
                        }
                      })}
                    />
                  </Stack>
                </Tabs.Panel>

                <Tabs.Panel value="mapping" pt="md">
                  <Stack gap="md">
                    <Group justify="space-between">
                      <Text size="sm" c="dimmed">
                        Mapeie campos do checkout para sua API:
                      </Text>
                      <Button size="xs" variant="light" onClick={addFieldMapping} leftSection={<IconPlus size={14} />}>
                        Adicionar Campo
                      </Button>
                    </Group>

                    {currentIntegration.config.fieldMapping.map((mapping, index) => (
                      <Card key={index} withBorder p="sm">
                        <Group gap="xs" align="flex-end">
                          <Select
                            label="Campo Origem"
                            placeholder="Selecione"
                            value={mapping.source}
                            onChange={(value) => updateFieldMapping(index, 'source', value)}
                            data={AVAILABLE_FIELDS}
                            searchable
                            style={{ flex: 1 }}
                          />
                          <TextInput
                            label="Campo Destino"
                            placeholder="nome_campo_api"
                            value={mapping.target}
                            onChange={(e) => updateFieldMapping(index, 'target', e.target.value)}
                            style={{ flex: 1 }}
                          />
                          <ActionIcon color="red" size="lg" onClick={() => removeFieldMapping(index)}>
                            <IconTrash size={16} />
                          </ActionIcon>
                        </Group>
                      </Card>
                    ))}

                    {currentIntegration.config.fieldMapping.length === 0 && (
                      <Alert color="gray" icon={<IconAlertCircle size={16} />}>
                        <Text size="sm">
                          Nenhum mapeamento configurado. Se o body template estiver preenchido, ele será usado.
                        </Text>
                      </Alert>
                    )}
                  </Stack>
                </Tabs.Panel>
              </Tabs>

              <Divider />

              <Group justify="space-between">
                <Group>
                  {(currentIntegration.type === 'api' || currentIntegration.type === 'webhook') && (
                    <Button
                      variant="light"
                      leftSection={<IconPlayerPlay size={16} />}
                      onClick={() => {
                        handleTestIntegration();
                        openTestModal();
                      }}
                      loading={testing}
                    >
                      Testar Integration
                    </Button>
                  )}
                </Group>
                <Group>
                  <Button variant="subtle" onClick={closeModal}>
                    Cancelar
                  </Button>
                  <Button onClick={handleSaveIntegration} leftSection={<IconCheck size={16} />}>
                    Salvar Integration
                  </Button>
                </Group>
              </Group>
            </Stack>
          )}
        </Modal>

        <Modal
          opened={testModalOpened}
          onClose={closeTestModal}
          title={<Text fw={600}>Resultado do Teste</Text>}
          size="lg"
        >
          {testing ? (
            <Stack align="center" py="xl">
              <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-600 border-t-transparent"></div>
              <Text c="dimmed">Executando teste...</Text>
            </Stack>
          ) : testResult ? (
            <Stack gap="md">
              <Alert
                color={testResult.success ? 'green' : 'red'}
                icon={testResult.success ? <IconCheck size={16} /> : <IconAlertCircle size={16} />}
              >
                {testResult.message}
              </Alert>

              {testResult.statusCode && (
                <div>
                  <Text size="sm" fw={500} mb="xs">Status HTTP</Text>
                  <Code block>{testResult.statusCode} {testResult.statusText}</Code>
                </div>
              )}

              {testResult.data && (
                <div>
                  <Text size="sm" fw={500} mb="xs">Resposta</Text>
                  <Code block style={{ maxHeight: '300px', overflow: 'auto' }}>
                    {JSON.stringify(testResult.data, null, 2)}
                  </Code>
                </div>
              )}
            </Stack>
          ) : null}
        </Modal>
      </AppShell.Main>
    </AppShell>
  );
}
