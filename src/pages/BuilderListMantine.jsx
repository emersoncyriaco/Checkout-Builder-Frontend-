import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import API_BASE_URL from '../config/api';
import {
  AppShell,
  Burger,
  Group,
  Text,
  NavLink,
  Card,
  Badge,
  Button,
  Menu,
  ActionIcon,
  Grid,
  Title,
  Container,
  Stack,
  Loader,
  Center,
  Paper,
  rem,
} from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { notifications } from '@mantine/notifications';
import {
  IconLayoutDashboard,
  IconFileText,
  IconLink,
  IconPlus,
  IconEdit,
  IconEye,
  IconCopy,
  IconTrash,
  IconDotsVertical,
  IconFileOff,
  IconPlug,
} from '@tabler/icons-react';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

export default function BuilderList() {
  const navigate = useNavigate();
  const [mobileOpened, { toggle: toggleMobile }] = useDisclosure();
  const [desktopOpened, { toggle: toggleDesktop }] = useDisclosure(true);
  const [checkouts, setCheckouts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCheckouts();
  }, []);

  const fetchCheckouts = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/builder`);
      const data = await response.json();
      if (data.success) {
        setCheckouts(data.checkouts);
      }
    } catch (error) {
      console.error('Erro ao carregar checkouts:', error);
      notifications.show({
        title: 'Erro',
        message: 'Não foi possível carregar os checkouts',
        color: 'red',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleNew = () => {
    navigate('/builder/new');
  };

  const handleEdit = (id) => {
    navigate(`/builder/${id}`);
  };

  const handleView = (slug) => {
    window.open(`/checkout/${slug}`, '_blank');
  };

  const handleClone = async (id) => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/builder/${id}/clone`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      });
      const data = await response.json();
      if (data.success) {
        notifications.show({
          title: 'Sucesso',
          message: 'Checkout clonado com sucesso!',
          color: 'green',
        });
        fetchCheckouts();
      }
    } catch (error) {
      console.error('Erro ao clonar:', error);
      notifications.show({
        title: 'Erro',
        message: 'Não foi possível clonar o checkout',
        color: 'red',
      });
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Tem certeza que deseja excluir este checkout?')) return;

    try {
      const response = await fetch(`${API_BASE_URL}/api/builder/${id}`, {
        method: 'DELETE',
      });
      const data = await response.json();
      if (data.success) {
        notifications.show({
          title: 'Sucesso',
          message: 'Checkout excluído com sucesso!',
          color: 'green',
        });
        fetchCheckouts();
      }
    } catch (error) {
      console.error('Erro ao excluir:', error);
      notifications.show({
        title: 'Erro',
        message: 'Não foi possível excluir o checkout',
        color: 'red',
      });
    }
  };

  const formatDate = (date) => {
    return format(new Date(date), "dd 'de' MMM, yyyy", { locale: ptBR });
  };

  const getTypeBadge = (type) => {
    const badges = {
      'pix-modal': { label: 'PIX Modal', color: 'violet' },
      '2-step': { label: '2 Etapas', color: 'blue' },
      '3-step': { label: '3 Etapas', color: 'green' },
    };
    return badges[type] || badges['2-step'];
  };

  return (
    <AppShell
      header={{ height: 60 }}
      navbar={{
        width: 300,
        breakpoint: 'sm',
        collapsed: { mobile: !mobileOpened, desktop: !desktopOpened },
      }}
      padding="md"
    >
      <AppShell.Header>
        <Group h="100%" px="md" justify="space-between">
          <Group>
            <Burger opened={mobileOpened} onClick={toggleMobile} hiddenFrom="sm" size="sm" />
            <Burger opened={desktopOpened} onClick={toggleDesktop} visibleFrom="sm" size="sm" />
            <Text fw={700} size="xl">
              Paradise Builder
            </Text>
          </Group>
          <Button leftSection={<IconPlus size={18} />} onClick={handleNew}>
            Novo Checkout
          </Button>
        </Group>
      </AppShell.Header>

      <AppShell.Navbar p="md">
        <AppShell.Section grow>
          <Stack gap="xs">
            <Text size="xs" c="dimmed" fw={700} tt="uppercase" mb="xs">
              Navegação
            </Text>

            <NavLink
              label="Dashboard"
              leftSection={<IconLayoutDashboard size={20} stroke={1.5} />}
              rightSection={
                <Badge size="xs" variant="filled" color="gray">
                  Em breve
                </Badge>
              }
              disabled
            />

            <NavLink
              label="Meus Checkouts"
              leftSection={<IconFileText size={20} stroke={1.5} />}
              active
              variant="filled"
            />

            <NavLink
              label="Gateways"
              leftSection={<IconLink size={20} stroke={1.5} />}
              onClick={() => navigate('/builder/gateways')}
            />
          </Stack>
        </AppShell.Section>

        <AppShell.Section>
          <Paper p="md" withBorder>
            <Group>
              <div
                style={{
                  width: rem(40),
                  height: rem(40),
                  borderRadius: rem(8),
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  fontWeight: 700,
                }}
              >
                PB
              </div>
              <div style={{ flex: 1 }}>
                <Text size="sm" fw={600}>
                  Paradise Builder
                </Text>
                <Text size="xs" c="dimmed">
                  Versão 2.0 Pro
                </Text>
              </div>
            </Group>
          </Paper>
        </AppShell.Section>
      </AppShell.Navbar>

      <AppShell.Main>
        <Container size="xl" p={0}>
          <Stack gap="xl">
            <div>
              <Title order={1} mb="xs">
                Meus Checkouts
              </Title>
              <Text c="dimmed">Gerencie seus checkouts de vendas</Text>
            </div>

            {loading ? (
              <Center py={100}>
                <Stack align="center" gap="md">
                  <Loader size="lg" />
                  <Text c="dimmed">Carregando checkouts...</Text>
                </Stack>
              </Center>
            ) : checkouts.length === 0 ? (
              <Paper p={60} withBorder radius="md">
                <Stack align="center" gap="lg">
                  <div
                    style={{
                      width: rem(80),
                      height: rem(80),
                      borderRadius: rem(40),
                      background: 'var(--mantine-color-gray-1)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <IconFileOff size={40} stroke={1.5} color="var(--mantine-color-gray-5)" />
                  </div>
                  <div style={{ textAlign: 'center' }}>
                    <Title order={3} mb="xs">
                      Nenhum checkout criado ainda
                    </Title>
                    <Text c="dimmed" size="sm">
                      Comece criando seu primeiro checkout de pagamento.
                      <br />É rápido, simples e você pode personalizar tudo.
                    </Text>
                  </div>
                  <Button
                    leftSection={<IconPlus size={18} />}
                    size="lg"
                    onClick={handleNew}
                  >
                    Criar meu primeiro checkout
                  </Button>
                </Stack>
              </Paper>
            ) : (
              <Grid>
                {checkouts.map((checkout) => {
                  const badge = getTypeBadge(checkout.settings?.checkoutType);

                  return (
                    <Grid.Col key={checkout._id} span={{ base: 12, sm: 6, lg: 4 }}>
                      <Card shadow="sm" padding="lg" radius="md" withBorder>
                        <Stack gap="md">
                          <Group justify="space-between" align="flex-start">
                            <div style={{ flex: 1, minWidth: 0 }}>
                              <Text fw={700} size="lg" truncate mb={4}>
                                {checkout.name}
                              </Text>
                              <Text size="sm" c="dimmed" truncate>
                                {checkout.product.name}
                              </Text>
                            </div>

                            <Menu shadow="md" width={200} position="bottom-end">
                              <Menu.Target>
                                <ActionIcon variant="subtle" color="gray">
                                  <IconDotsVertical size={18} />
                                </ActionIcon>
                              </Menu.Target>

                              <Menu.Dropdown>
                                <Menu.Item
                                  leftSection={<IconCopy size={16} />}
                                  onClick={() => handleClone(checkout._id)}
                                >
                                  Clonar
                                </Menu.Item>
                                <Menu.Divider />
                                <Menu.Item
                                  color="red"
                                  leftSection={<IconTrash size={16} />}
                                  onClick={() => handleDelete(checkout._id)}
                                >
                                  Excluir
                                </Menu.Item>
                              </Menu.Dropdown>
                            </Menu>
                          </Group>

                          <Badge color={badge.color} variant="light">
                            {badge.label}
                          </Badge>

                          <Paper p="md" withBorder>
                            <Text size="xl" fw={900} ta="center">
                              R$ {checkout.product.price.toFixed(2).replace('.', ',')}
                            </Text>
                          </Paper>

                          <Text size="xs" c="dimmed">
                            Criado em {formatDate(checkout.createdAt)}
                          </Text>

                          <Group grow>
                            <Button
                              leftSection={<IconEdit size={16} />}
                              onClick={() => handleEdit(checkout._id)}
                            >
                              Editar
                            </Button>
                            <Button
                              variant="light"
                              leftSection={<IconEye size={16} />}
                              onClick={() => handleView(checkout.slug)}
                            >
                              Ver
                            </Button>
                          </Group>

                          <Button
                            variant="outline"
                            fullWidth
                            leftSection={<IconPlug size={16} />}
                            onClick={() => navigate(`/builder/${checkout._id}/integrations`)}
                          >
                            Integrações
                          </Button>
                        </Stack>
                      </Card>
                    </Grid.Col>
                  );
                })}
              </Grid>
            )}
          </Stack>
        </Container>
      </AppShell.Main>
    </AppShell>
  );
}
