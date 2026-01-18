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
  Paper,
  SegmentedControl,
  Accordion,
  Radio,
  TextInput,
  Textarea,
  NumberInput,
  ColorInput,
  Checkbox,
  FileButton,
  Badge,
  ActionIcon,
  CopyButton,
  Tooltip,
  Code,
  Alert,
  Box,
  rem,
  Image,
  Switch,
  Select,
  MultiSelect,
  Slider,
  Divider,
} from '@mantine/core';
import { notifications } from '@mantine/notifications';
import {
  IconDeviceMobile,
  IconDeviceDesktop,
  IconCheck,
  IconCopy,
  IconUpload,
  IconX,
  IconAlertCircle,
  IconBolt,
  IconChevronLeft,
  IconPalette,
  IconSettings,
  IconShoppingCart,
  IconPlug,
} from '@tabler/icons-react';
import CheckoutRenderer from '../components/checkout/CheckoutRenderer';

export default function BuilderPageMantine() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [preview, setPreview] = useState('mobile');
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);
  const [activeGateways, setActiveGateways] = useState([]);

  // Estado completo do checkout
  const [config, setConfig] = useState({
    id: null,
    name: '',
    slug: '',
    checkoutType: '2-step',
    template: 'modern',
    selectedGateway: null,
    product: {
      name: 'Seu Produto',
      description: 'Descrição do produto',
      price: 97.00,
      image: '',
    },
    pixModalConfig: {
      expirationMinutes: 30,
      modalText: 'Aguardando confirmação do pagamento...',
      autoClose: false,
    },
    theme: {
      primaryColor: '#FF6B9D',
      secondaryColor: '#1a1a1a',
      backgroundColor: '#FFFFFF',
      textColor: '#1A1A1A',
      buttonColor: '#1A1A1A',
      buttonTextColor: '#FFFFFF',
      borderRadius: '8px',
    },
    settings: {
      showProgressBar: true,
      requiredFields: ['name', 'email', 'phone'],
      enableTracking: true,
      paymentMethods: ['pix', 'credit_card'],
    },
  });

  useEffect(() => {
    loadActiveGateways();
    if (id && id !== 'new') {
      loadCheckout();
    } else {
      setLoading(false);
    }
  }, [id]);

  const loadActiveGateways = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/gateways?activeOnly=true`);
      const data = await response.json();
      if (data.success) {
        const active = data.gateways.filter(g => g.status === 'active' && g.isActive);
        setActiveGateways(active);
      }
    } catch (error) {
      console.error('Erro ao carregar gateways:', error);
    }
  };

  const loadCheckout = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/builder/${id}`);
      const data = await response.json();
      
      if (data.success) {
        const theme = data.checkout.theme.colors || data.checkout.theme;
        setConfig({
          id: data.checkout._id,
          name: data.checkout.name,
          slug: data.checkout.slug,
          checkoutType: data.checkout.settings?.checkoutType || '2-step',
          template: data.checkout.template || 'modern',
          selectedGateway: data.checkout.selectedGateway || null,
          product: data.checkout.product,
          pixModalConfig: data.checkout.settings?.pixModalConfig || {
            expirationMinutes: 30,
            modalText: 'Aguardando confirmação do pagamento...',
            autoClose: false,
          },
          theme: {
            primaryColor: theme.primary || theme.accent || '#FF6B9D',
            secondaryColor: theme.secondary || '#1a1a1a',
            backgroundColor: theme.background || '#FFFFFF',
            textColor: theme.text || '#1A1A1A',
            buttonColor: theme.buttonBackground || theme.primary || '#FF6B9D',
            buttonTextColor: theme.buttonText || '#FFFFFF',
            borderRadius: '8px',
          },
          settings: {
            showProgressBar: data.checkout.settings?.showProgressBar !== undefined ? 
              data.checkout.settings.showProgressBar : true,
            requiredFields: data.checkout.settings?.requiredFields || ['name', 'email', 'phone'],
            enableTracking: data.checkout.settings?.enableTracking !== undefined ? 
              data.checkout.settings.enableTracking : true,
            paymentMethods: data.checkout.settings?.paymentMethods || ['pix', 'credit_card'],
          },
        });
      }
    } catch (error) {
      notifications.show({
        title: 'Erro',
        message: 'Não foi possível carregar o checkout',
        color: 'red',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!config.settings.paymentMethods || config.settings.paymentMethods.length === 0) {
      notifications.show({
        title: 'Validação',
        message: 'Selecione pelo menos um método de pagamento',
        color: 'yellow',
      });
      return;
    }

    setSaving(true);
    try {
      const payload = {
        name: config.name,
        slug: config.slug,
        template: config.template,
        product: config.product,
        selectedGateway: config.selectedGateway,
        settings: {
          checkoutType: config.checkoutType,
          showProgressBar: config.settings.showProgressBar,
          requiredFields: config.settings.requiredFields,
          enableTracking: config.settings.enableTracking,
          paymentMethods: config.settings.paymentMethods,
          pixModalConfig: config.pixModalConfig,
        },
        theme: {
          colors: {
            primary: config.theme.primaryColor,
            secondary: config.theme.secondaryColor,
            accent: config.theme.primaryColor,
            background: config.theme.backgroundColor,
            text: config.theme.textColor,
            buttonBackground: config.theme.buttonColor,
            buttonText: config.theme.buttonTextColor,
            border: '#e0e0e0',
          },
        },
      };

      const url = id === 'new'
        ? `${API_BASE_URL}/api/builder`
        : `${API_BASE_URL}/api/builder/${id}`;

      const response = await fetch(url, {
        method: id === 'new' ? 'POST' : 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (data.success) {
        notifications.show({
          title: 'Sucesso!',
          message: 'Checkout salvo com sucesso',
          color: 'green',
          icon: <IconCheck size={18} />,
        });
        
        if (id === 'new') {
          navigate(`/builder/${data.checkout._id}`);
        } else {
          setConfig(prev => ({ ...prev, id: data.checkout._id }));
        }
      }
    } catch (error) {
      notifications.show({
        title: 'Erro',
        message: 'Não foi possível salvar o checkout',
        color: 'red',
      });
    } finally {
      setSaving(false);
    }
  };

  const handleImageUpload = async (file) => {
    if (!file) return;

    const formData = new FormData();
    formData.append('image', file);

    try {
      const response = await fetch(`${API_BASE_URL}/api/upload`, {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setConfig(prev => ({
          ...prev,
          product: {
            ...prev.product,
            image: `${API_BASE_URL}${data.imageUrl}`,
          },
        }));

        notifications.show({
          title: 'Sucesso',
          message: 'Imagem enviada com sucesso!',
          color: 'green',
        });
      }
    } catch (error) {
      notifications.show({
        title: 'Erro',
        message: 'Não foi possível fazer upload da imagem',
        color: 'red',
      });
    }
  };

  const mockCheckoutData = {
    theme: {
      colors: {
        primary: config.theme.primaryColor,
        secondary: config.theme.secondaryColor,
        accent: config.theme.primaryColor,
        buttonBackground: config.theme.buttonColor,
        buttonText: config.theme.buttonTextColor,
        background: config.theme.backgroundColor,
        text: config.theme.textColor,
        border: '#e0e0e0',
      },
    },
    product: config.product,
    settings: {
      checkoutType: config.checkoutType,
      showProgressBar: config.settings.showProgressBar,
      paymentMethods: config.settings.paymentMethods,
    },
  };

  const scriptCode = `<script src="http://localhost:5173/pix-modal.js"></script>`;
  const buttonCode = `<button onclick="openPixModal('${config.slug || 'seu-checkout'}')">
  Comprar Agora com PIX
</button>`;

  if (loading) {
    return (
      <Box style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Stack align="center" gap="md">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-600 border-t-transparent"></div>
          <Text c="dimmed">Carregando checkout...</Text>
        </Stack>
      </Box>
    );
  }

  return (
    <AppShell padding={0}>
      <AppShell.Main style={{ background: '#F8F9FA' }}>
        <Container size="100%" p={0} style={{ maxWidth: '100%' }}>
          {/* HEADER */}
          <Group justify="space-between" p="xl" bg="white" style={{ borderBottom: '1px solid #E9ECEF' }}>
            <Group>
              <ActionIcon variant="subtle" onClick={() => navigate('/builder')} size="lg">
                <IconChevronLeft size={20} />
              </ActionIcon>
              <div>
                <Title order={3}>Paradise Builder</Title>
                <Text size="sm" c="dimmed">Configure seu checkout de alta conversão</Text>
              </div>
            </Group>
            <Group>
              <Button variant="light" onClick={() => navigate('/builder')}>
                Cancelar
              </Button>
              {id && id !== 'new' && (
                <Button
                  variant="outline"
                  leftSection={<IconPlug size={18} />}
                  onClick={() => navigate(`/builder/${id}/integrations`)}
                >
                  Integrações
                </Button>
              )}
              <Button
                leftSection={<IconCheck size={18} />}
                onClick={handleSave}
                loading={saving}
                size="md"
              >
                Salvar Checkout
              </Button>
            </Group>
          </Group>

          <Group align="flex-start" gap={0} wrap="nowrap">
            {/* SIDEBAR - Configurações */}
            <Box
              style={{
                width: '420px',
                height: 'calc(100vh - 89px)',
                background: 'linear-gradient(180deg, #1E293B 0%, #0F172A 100%)',
                borderRight: '1px solid rgba(255,255,255,0.1)',
                overflowY: 'auto',
              }}
              p="xl"
            >
              <Stack gap="lg">
                {/* Informações Básicas */}
                <div>
                  <Group mb="xs">
                    <IconSettings size={18} color="white" />
                    <Text size="xs" tt="uppercase" fw={700} c="rgba(255,255,255,0.5)">
                      Informações Básicas
                    </Text>
                  </Group>
                  <Stack gap="sm">
                    <TextInput
                      label="Nome do Checkout"
                      placeholder="Ex: Curso de Marketing Digital"
                      value={config.name}
                      onChange={(e) => setConfig(prev => ({ ...prev, name: e.target.value }))}
                      styles={{
                        label: { color: 'white', marginBottom: 8, fontWeight: 600 },
                        input: {
                          background: 'rgba(255,255,255,0.1)',
                          border: '1px solid rgba(255,255,255,0.2)',
                          color: 'white',
                          '&:focus': {
                            borderColor: 'rgba(255,255,255,0.4)',
                          },
                        },
                      }}
                    />
                    <TextInput
                      label="Slug (URL)"
                      placeholder="curso-marketing"
                      value={config.slug}
                      onChange={(e) => setConfig(prev => ({ ...prev, slug: e.target.value }))}
                      styles={{
                        label: { color: 'white', marginBottom: 8, fontWeight: 600 },
                        input: {
                          background: 'rgba(255,255,255,0.1)',
                          border: '1px solid rgba(255,255,255,0.2)',
                          color: 'white',
                        },
                      }}
                    />
                  </Stack>
                </div>

                <Divider color="rgba(255,255,255,0.1)" />

                {/* Accordions */}
                <Accordion
                  variant="separated"
                  defaultValue={['tipo', 'produto', 'tema']}
                  multiple
                  styles={{
                    item: {
                      background: 'rgba(255,255,255,0.05)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      '&[data-active]': {
                        background: 'rgba(255,255,255,0.08)',
                      },
                    },
                    control: {
                      '&:hover': {
                        background: 'rgba(255,255,255,0.05)',
                      },
                    },
                    label: { color: 'white', fontWeight: 600 },
                    content: { color: 'white' },
                  }}
                >
                  {/* TIPO DE CHECKOUT */}
                  <Accordion.Item value="tipo">
                    <Accordion.Control>
                      <Group gap="xs">
                        <IconShoppingCart size={18} />
                        <Text>Tipo de Checkout</Text>
                      </Group>
                    </Accordion.Control>
                    <Accordion.Panel>
                      <Stack gap="md">
                        <Radio.Group
                          value={config.checkoutType}
                          onChange={(value) => setConfig(prev => ({ ...prev, checkoutType: value }))}
                        >
                          <Stack gap="sm">
                            <Radio
                              value="2-step"
                              label={
                                <div>
                                  <Text fw={500} c="white">2 Etapas</Text>
                                  <Text size="xs" c="dimmed">Identificação + Pagamento</Text>
                                </div>
                              }
                              styles={{ label: { color: 'white' }, radio: { cursor: 'pointer' } }}
                            />
                            <Radio
                              value="3-step"
                              label={
                                <div>
                                  <Text fw={500} c="white">3 Etapas</Text>
                                  <Text size="xs" c="dimmed">Identificação + Endereço + Pagamento</Text>
                                </div>
                              }
                              styles={{ label: { color: 'white' } }}
                            />
                            <Radio
                              value="pix-modal"
                              label={
                                <Group gap="xs">
                                  <div>
                                    <Group gap={6}>
                                      <Text fw={500} c="white">PIX Modal</Text>
                                      <Badge 
                                        size="xs" 
                                        variant="filled" 
                                        color="yellow" 
                                        leftSection={<IconBolt size={12} />}
                                      >
                                        Rápido
                                      </Badge>
                                    </Group>
                                    <Text size="xs" c="dimmed">Pagamento direto, sem formulário</Text>
                                  </div>
                                </Group>
                              }
                              styles={{ label: { color: 'white' } }}
                            />
                          </Stack>
                        </Radio.Group>

                        <Divider color="rgba(255,255,255,0.1)" />

                        <Switch
                          label="Mostrar barra de progresso"
                          checked={config.settings.showProgressBar}
                          onChange={(e) => setConfig(prev => ({
                            ...prev,
                            settings: { ...prev.settings, showProgressBar: e.target.checked },
                          }))}
                          styles={{ 
                            label: { color: 'white', fontWeight: 500 },
                            track: { cursor: 'pointer' },
                          }}
                        />

                        <Switch
                          label="Habilitar tracking/analytics"
                          checked={config.settings.enableTracking}
                          onChange={(e) => setConfig(prev => ({
                            ...prev,
                            settings: { ...prev.settings, enableTracking: e.target.checked },
                          }))}
                          styles={{ label: { color: 'white', fontWeight: 500 } }}
                        />

                        <MultiSelect
                          label="Campos obrigatórios"
                          value={config.settings.requiredFields}
                          onChange={(value) => setConfig(prev => ({
                            ...prev,
                            settings: { ...prev.settings, requiredFields: value },
                          }))}
                          data={[
                            { value: 'name', label: 'Nome' },
                            { value: 'email', label: 'E-mail' },
                            { value: 'phone', label: 'Telefone' },
                            { value: 'cpf', label: 'CPF' },
                          ]}
                          styles={{
                            label: { color: 'white', marginBottom: 8, fontWeight: 600 },
                            input: {
                              background: 'rgba(255,255,255,0.1)',
                              border: '1px solid rgba(255,255,255,0.2)',
                              color: 'white',
                            },
                          }}
                        />

                        <MultiSelect
                          label="Métodos de pagamento"
                          description="Selecione quais formas de pagamento estarão disponíveis"
                          value={config.settings.paymentMethods}
                          onChange={(value) => setConfig(prev => ({
                            ...prev,
                            settings: { ...prev.settings, paymentMethods: value },
                          }))}
                          data={[
                            { value: 'pix', label: 'PIX' },
                            { value: 'credit_card', label: 'Cartão de Crédito' },
                          ]}
                          required
                          styles={{
                            label: { color: 'white', marginBottom: 8, fontWeight: 600 },
                            description: { color: 'rgba(255,255,255,0.7)', marginBottom: 8 },
                            input: {
                              background: 'rgba(255,255,255,0.1)',
                              border: '1px solid rgba(255,255,255,0.2)',
                              color: 'white',
                            },
                          }}
                        />

                        <Divider color="rgba(255,255,255,0.1)" />

                        <div>
                          <Text size="sm" c="white" mb={8} fw={600}>Gateway de Pagamento</Text>
                          <Text size="xs" c="rgba(255,255,255,0.7)" mb={12}>
                            Selecione qual gateway processar os pagamentos deste checkout
                          </Text>
                          
                          {activeGateways.length === 0 ? (
                            <Alert 
                              color="yellow" 
                              icon={<IconAlertCircle size={18} />}
                              styles={{
                                root: { background: 'rgba(250, 176, 5, 0.1)', border: '1px solid rgba(250, 176, 5, 0.3)' },
                                title: { color: 'white' },
                                message: { color: 'rgba(255,255,255,0.9)' },
                              }}
                            >
                              <Stack gap="xs">
                                <Text size="sm">Nenhuma gateway configurada.</Text>
                                <Button
                                  size="xs"
                                  variant="light"
                                  color="yellow"
                                  onClick={() => navigate('/builder/gateways')}
                                >
                                  Configurar Gateway
                                </Button>
                              </Stack>
                            </Alert>
                          ) : (
                            <Select
                              placeholder="Selecione uma gateway"
                              value={config.selectedGateway}
                              onChange={(value) => setConfig(prev => ({ ...prev, selectedGateway: value }))}
                              data={activeGateways.map(gw => ({
                                value: gw.id,
                                label: `${gw.name}${gw.config?.environment ? ` (${gw.config.environment})` : ''}`,
                              }))}
                              clearable
                              styles={{
                                input: {
                                  background: 'rgba(255,255,255,0.1)',
                                  border: '1px solid rgba(255,255,255,0.2)',
                                  color: 'white',
                                },
                              }}
                            />
                          )}
                        </div>
                      </Stack>
                    </Accordion.Panel>
                  </Accordion.Item>

                  {/* PIX MODAL CONFIG */}
                  {config.checkoutType === 'pix-modal' && (
                    <Accordion.Item value="pix-config">
                      <Accordion.Control>
                        <Group gap="xs">
                          <IconBolt size={18} />
                          <Text>Configuração PIX Modal</Text>
                        </Group>
                      </Accordion.Control>
                      <Accordion.Panel>
                        <Stack gap="md">
                          <NumberInput
                            label="Tempo de expiração (minutos)"
                            value={config.pixModalConfig.expirationMinutes}
                            onChange={(val) => setConfig(prev => ({
                              ...prev,
                              pixModalConfig: { ...prev.pixModalConfig, expirationMinutes: val },
                            }))}
                            min={5}
                            max={120}
                            styles={{
                              label: { color: 'white', marginBottom: 8, fontWeight: 600 },
                              input: {
                                background: 'rgba(255,255,255,0.1)',
                                border: '1px solid rgba(255,255,255,0.2)',
                                color: 'white',
                              },
                            }}
                          />

                          <TextInput
                            label="Texto do modal"
                            value={config.pixModalConfig.modalText}
                            onChange={(e) => setConfig(prev => ({
                              ...prev,
                              pixModalConfig: { ...prev.pixModalConfig, modalText: e.target.value },
                            }))}
                            styles={{
                              label: { color: 'white', marginBottom: 8, fontWeight: 600 },
                              input: {
                                background: 'rgba(255,255,255,0.1)',
                                border: '1px solid rgba(255,255,255,0.2)',
                                color: 'white',
                              },
                            }}
                          />

                          <Switch
                            label="Fechar modal automaticamente após pagamento"
                            checked={config.pixModalConfig.autoClose}
                            onChange={(e) => setConfig(prev => ({
                              ...prev,
                              pixModalConfig: { ...prev.pixModalConfig, autoClose: e.target.checked },
                            }))}
                            styles={{ label: { color: 'white', fontWeight: 500 } }}
                          />

                          <Alert 
                            color="blue" 
                            title="Como Integrar" 
                            icon={<IconAlertCircle size={18} />}
                            styles={{
                              root: { background: 'rgba(59, 130, 246, 0.1)', border: '1px solid rgba(59, 130, 246, 0.3)' },
                              title: { color: 'white' },
                              message: { color: 'rgba(255,255,255,0.9)' },
                            }}
                          >
                            <Stack gap="xs">
                              <Text size="sm">1. Cole no {'<head>'}:</Text>
                              <Code block styles={{ root: { background: 'rgba(0,0,0,0.3)', color: 'white' } }}>
                                {scriptCode}
                              </Code>
                              <CopyButton value={scriptCode}>
                                {({ copied, copy }) => (
                                  <Button
                                    size="xs"
                                    variant="light"
                                    leftSection={copied ? <IconCheck size={14} /> : <IconCopy size={14} />}
                                    onClick={copy}
                                  >
                                    {copied ? 'Copiado!' : 'Copiar Script'}
                                  </Button>
                                )}
                              </CopyButton>

                              <Text size="sm" mt="xs">2. Use no botão:</Text>
                              <Code block styles={{ root: { background: 'rgba(0,0,0,0.3)', color: 'white' } }}>
                                {buttonCode}
                              </Code>
                              <CopyButton value={buttonCode}>
                                {({ copied, copy }) => (
                                  <Button
                                    size="xs"
                                    variant="light"
                                    leftSection={copied ? <IconCheck size={14} /> : <IconCopy size={14} />}
                                    onClick={copy}
                                  >
                                    {copied ? 'Copiado!' : 'Copiar Botão'}
                                  </Button>
                                )}
                              </CopyButton>
                            </Stack>
                          </Alert>
                        </Stack>
                      </Accordion.Panel>
                    </Accordion.Item>
                  )}

                  {/* PRODUTO */}
                  <Accordion.Item value="produto">
                    <Accordion.Control>
                      <Group gap="xs">
                        <IconShoppingCart size={18} />
                        <Text>Conteúdo do Produto</Text>
                      </Group>
                    </Accordion.Control>
                    <Accordion.Panel>
                      <Stack gap="md">
                        <TextInput
                          label="Nome do Produto"
                          value={config.product.name}
                          onChange={(e) => setConfig(prev => ({
                            ...prev,
                            product: { ...prev.product, name: e.target.value },
                          }))}
                          styles={{
                            label: { color: 'white', marginBottom: 8, fontWeight: 600 },
                            input: {
                              background: 'rgba(255,255,255,0.1)',
                              border: '1px solid rgba(255,255,255,0.2)',
                              color: 'white',
                            },
                          }}
                        />

                        <Textarea
                          label="Descrição"
                          value={config.product.description}
                          onChange={(e) => setConfig(prev => ({
                            ...prev,
                            product: { ...prev.product, description: e.target.value },
                          }))}
                          rows={3}
                          styles={{
                            label: { color: 'white', marginBottom: 8, fontWeight: 600 },
                            input: {
                              background: 'rgba(255,255,255,0.1)',
                              border: '1px solid rgba(255,255,255,0.2)',
                              color: 'white',
                            },
                          }}
                        />

                        <NumberInput
                          label="Preço (R$)"
                          value={config.product.price}
                          onChange={(val) => setConfig(prev => ({
                            ...prev,
                            product: { ...prev.product, price: val },
                          }))}
                          decimalScale={2}
                          fixedDecimalScale
                          prefix="R$ "
                          styles={{
                            label: { color: 'white', marginBottom: 8, fontWeight: 600 },
                            input: {
                              background: 'rgba(255,255,255,0.1)',
                              border: '1px solid rgba(255,255,255,0.2)',
                              color: 'white',
                            },
                          }}
                        />

                        <div>
                          <Text size="sm" c="white" mb={8} fw={600}>Imagem do Produto</Text>
                          {config.product.image ? (
                            <Stack gap="xs">
                              <Image
                                src={config.product.image}
                                alt="Produto"
                                radius="md"
                                h={140}
                                fit="cover"
                              />
                              <Button
                                variant="light"
                                color="red"
                                size="xs"
                                leftSection={<IconX size={14} />}
                                onClick={() => setConfig(prev => ({
                                  ...prev,
                                  product: { ...prev.product, image: '' },
                                }))}
                              >
                                Remover Imagem
                              </Button>
                            </Stack>
                          ) : (
                            <FileButton onChange={handleImageUpload} accept="image/png,image/jpeg,image/webp">
                              {(props) => (
                                <Button
                                  {...props}
                                  variant="light"
                                  fullWidth
                                  leftSection={<IconUpload size={18} />}
                                >
                                  Fazer Upload
                                </Button>
                              )}
                            </FileButton>
                          )}
                        </div>
                      </Stack>
                    </Accordion.Panel>
                  </Accordion.Item>

                  {/* TEMA */}
                  <Accordion.Item value="tema">
                    <Accordion.Control>
                      <Group gap="xs">
                        <IconPalette size={18} />
                        <Text>Tema e Cores</Text>
                      </Group>
                    </Accordion.Control>
                    <Accordion.Panel>
                      <Stack gap="md">
                        <ColorInput
                          label="Cor Primária"
                          value={config.theme.primaryColor}
                          onChange={(val) => setConfig(prev => ({
                            ...prev,
                            theme: { ...prev.theme, primaryColor: val },
                          }))}
                          format="hex"
                          swatches={['#FF6B9D', '#667eea', '#f093fb', '#4facfe', '#fa709a', '#30cfd0']}
                          styles={{
                            label: { color: 'white', marginBottom: 8, fontWeight: 600 },
                            input: {
                              background: 'rgba(255,255,255,0.1)',
                              border: '1px solid rgba(255,255,255,0.2)',
                              color: 'white',
                            },
                          }}
                        />

                        <ColorInput
                          label="Cor do Botão"
                          value={config.theme.buttonColor}
                          onChange={(val) => setConfig(prev => ({
                            ...prev,
                            theme: { ...prev.theme, buttonColor: val },
                          }))}
                          format="hex"
                          swatches={['#1A1A1A', '#667eea', '#f093fb', '#4facfe', '#fa709a', '#30cfd0']}
                          styles={{
                            label: { color: 'white', marginBottom: 8, fontWeight: 600 },
                            input: {
                              background: 'rgba(255,255,255,0.1)',
                              border: '1px solid rgba(255,255,255,0.2)',
                              color: 'white',
                            },
                          }}
                        />

                        <ColorInput
                          label="Cor de Fundo"
                          value={config.theme.backgroundColor}
                          onChange={(val) => setConfig(prev => ({
                            ...prev,
                            theme: { ...prev.theme, backgroundColor: val },
                          }))}
                          format="hex"
                          swatches={['#FFFFFF', '#F9FAFB', '#F3F4F6', '#E5E7EB']}
                          styles={{
                            label: { color: 'white', marginBottom: 8, fontWeight: 600 },
                            input: {
                              background: 'rgba(255,255,255,0.1)',
                              border: '1px solid rgba(255,255,255,0.2)',
                              color: 'white',
                            },
                          }}
                        />

                        <ColorInput
                          label="Cor do Texto"
                          value={config.theme.textColor}
                          onChange={(val) => setConfig(prev => ({
                            ...prev,
                            theme: { ...prev.theme, textColor: val },
                          }))}
                          format="hex"
                          swatches={['#1A1A1A', '#374151', '#6B7280', '#9CA3AF']}
                          styles={{
                            label: { color: 'white', marginBottom: 8, fontWeight: 600 },
                            input: {
                              background: 'rgba(255,255,255,0.1)',
                              border: '1px solid rgba(255,255,255,0.2)',
                              color: 'white',
                            },
                          }}
                        />
                      </Stack>
                    </Accordion.Panel>
                  </Accordion.Item>
                </Accordion>
              </Stack>
            </Box>

            {/* PREVIEW - Área Principal */}
            <Box style={{ flex: 1, height: 'calc(100vh - 89px)', overflowY: 'auto' }} p="xl">
              <Stack gap="xl">
                <Group justify="center">
                  <SegmentedControl
                    value={preview}
                    onChange={setPreview}
                    size="md"
                    data={[
                      {
                        label: (
                          <Group gap={8} style={{ padding: '4px 8px' }}>
                            <IconDeviceMobile size={18} />
                            <span>Mobile</span>
                          </Group>
                        ),
                        value: 'mobile',
                      },
                      {
                        label: (
                          <Group gap={8} style={{ padding: '4px 8px' }}>
                            <IconDeviceDesktop size={18} />
                            <span>Desktop</span>
                          </Group>
                        ),
                        value: 'desktop',
                      },
                    ]}
                  />
                </Group>

                <div style={{ display: 'flex', justifyContent: 'center' }}>
                  {preview === 'mobile' ? (
                    <div style={{ 
                      width: '390px',
                      height: '844px',
                      backgroundColor: '#1e293b',
                      borderRadius: '40px',
                      boxShadow: '0 25px 50px rgba(0,0,0,0.3)',
                      overflow: 'hidden',
                      position: 'relative',
                      border: '12px solid #1e293b'
                    }}>
                      {/* Notch */}
                      <div style={{
                        position: 'absolute',
                        top: '0',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        width: '140px',
                        height: '30px',
                        backgroundColor: '#1e293b',
                        borderRadius: '0 0 20px 20px',
                        zIndex: 10
                      }} />
                      
                      <div style={{ 
                        width: '100%', 
                        height: '100%', 
                        overflowY: 'auto',
                        overflowX: 'hidden'
                      }}>
                        <CheckoutRenderer 
                          checkoutData={mockCheckoutData} 
                          mode="mobile"
                          onPaymentCreated={() => {
                            notifications.show({
                              title: 'Preview',
                              message: 'Pagamento não será processado no modo preview',
                              color: 'blue',
                            });
                            return null;
                          }}
                        />
                      </div>
                    </div>
                  ) : (
                    <div style={{ 
                      width: '100%',
                      maxWidth: '1200px',
                      minHeight: '600px',
                      backgroundColor: '#ffffff',
                      borderRadius: '16px',
                      boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
                      overflow: 'hidden',
                      border: '1px solid #e2e8f0'
                    }}>
                      <div style={{ 
                        width: '100%', 
                        height: '100%', 
                        overflowY: 'auto'
                      }}>
                        <CheckoutRenderer 
                          checkoutData={mockCheckoutData} 
                          mode="desktop"
                          onPaymentCreated={() => {
                            notifications.show({
                              title: 'Preview',
                              message: 'Pagamento não será processado no modo preview',
                              color: 'blue',
                            });
                            return null;
                          }}
                        />
                      </div>
                    </div>
                  )}
                </div>
              </Stack>
            </Box>
          </Group>
        </Container>
      </AppShell.Main>
    </AppShell>
  );
}
