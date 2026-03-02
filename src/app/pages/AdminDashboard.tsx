import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Avatar, AvatarFallback } from "../components/ui/avatar";
import { Badge } from "../components/ui/badge";
import { Input } from "../components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/ui/table";
import {
  Users,
  Calendar,
  DollarSign,
  TrendingUp,
  Search,
  UserCheck,
} from "lucide-react";

const recentBookings = [
  {
    id: 1,
    client: "Иван Иванов",
    trainer: "Алексей Петров",
    type: "Персональная",
    date: "28 фев",
    time: "10:00",
    status: "confirmed",
    amount: 2500,
  },
  {
    id: 2,
    client: "Мария Петрова",
    trainer: "Елена Смирнова",
    type: "Групповая",
    date: "28 фев",
    time: "18:00",
    status: "confirmed",
    amount: 800,
  },
  {
    id: 3,
    client: "Дмитрий Козлов",
    trainer: "Алексей Петров",
    type: "Персональная",
    date: "1 мар",
    time: "14:00",
    status: "pending",
    amount: 2500,
  },
  {
    id: 4,
    client: "Анна Смирнова",
    trainer: "Мария Иванова",
    type: "Групповая",
    date: "1 мар",
    time: "19:00",
    status: "confirmed",
    amount: 800,
  },
  {
    id: 5,
    client: "Петр Сидоров",
    trainer: "Дмитрий Козлов",
    type: "Персональная",
    date: "2 мар",
    time: "16:00",
    status: "confirmed",
    amount: 2500,
  },
];

const clients = [
  {
    id: 1,
    name: "Иван Иванов",
    email: "ivanov@mail.com",
    phone: "+7 (999) 111-11-11",
    sessions: 28,
    lastVisit: "Сегодня",
    status: "active",
  },
  {
    id: 2,
    name: "Мария Петрова",
    email: "petrova@mail.com",
    phone: "+7 (999) 222-22-22",
    sessions: 15,
    lastVisit: "Вчера",
    status: "active",
  },
  {
    id: 3,
    name: "Дмитрий Козлов",
    email: "kozlov@mail.com",
    phone: "+7 (999) 333-33-33",
    sessions: 12,
    lastVisit: "2 дня назад",
    status: "active",
  },
  {
    id: 4,
    name: "Анна Смирнова",
    email: "smirnova@mail.com",
    phone: "+7 (999) 444-44-44",
    sessions: 8,
    lastVisit: "3 дня назад",
    status: "active",
  },
];

const trainers = [
  {
    id: 1,
    name: "Алексей Петров",
    specialization: "Силовые тренировки",
    clients: 42,
    sessionsToday: 5,
    rating: 4.9,
  },
  {
    id: 2,
    name: "Мария Иванова",
    specialization: "Йога и растяжка",
    clients: 38,
    sessionsToday: 4,
    rating: 4.8,
  },
  {
    id: 3,
    name: "Дмитрий Козлов",
    specialization: "Функциональный тренинг",
    clients: 35,
    sessionsToday: 6,
    rating: 4.9,
  },
  {
    id: 4,
    name: "Елена Смирнова",
    specialization: "Пилатес",
    clients: 30,
    sessionsToday: 3,
    rating: 5.0,
  },
];

export function AdminDashboard() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">Панель управления</h1>
              <p className="text-gray-600 mt-1">Fitness Club</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-600">Администратор</p>
              <p className="font-semibold">admin@fitnessclub.ru</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Всего клиентов</p>
                  <p className="text-3xl font-bold mt-1">248</p>
                  <p className="text-sm text-green-600 mt-1">+12 за неделю</p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Users className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Записей сегодня</p>
                  <p className="text-3xl font-bold mt-1">42</p>
                  <p className="text-sm text-gray-600 mt-1">Персональных: 18</p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Выручка за месяц</p>
                  <p className="text-3xl font-bold mt-1">1.2М ₽</p>
                  <p className="text-sm text-green-600 mt-1">+18% к прошлому</p>
                </div>
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <DollarSign className="w-6 h-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Активных тренеров</p>
                  <p className="text-3xl font-bold mt-1">12</p>
                  <p className="text-sm text-gray-600 mt-1">Сегодня работают: 8</p>
                </div>
                <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                  <UserCheck className="w-6 h-6 text-yellow-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Card>
          <CardHeader>
            <CardTitle>Управление</CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="bookings">
              <TabsList className="mb-6">
                <TabsTrigger value="bookings">Записи</TabsTrigger>
                <TabsTrigger value="clients">Клиенты</TabsTrigger>
                <TabsTrigger value="trainers">Тренеры</TabsTrigger>
              </TabsList>

              {/* Bookings */}
              <TabsContent value="bookings">
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="relative flex-1 max-w-md">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <Input
                        placeholder="Поиск по клиенту или тренеру..."
                        className="pl-10"
                      />
                    </div>
                  </div>

                  <div className="border rounded-lg overflow-hidden">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Клиент</TableHead>
                          <TableHead>Тренер</TableHead>
                          <TableHead>Тип</TableHead>
                          <TableHead>Дата</TableHead>
                          <TableHead>Время</TableHead>
                          <TableHead>Сумма</TableHead>
                          <TableHead>Статус</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {recentBookings.map((booking) => (
                          <TableRow key={booking.id}>
                            <TableCell className="font-medium">
                              {booking.client}
                            </TableCell>
                            <TableCell>{booking.trainer}</TableCell>
                            <TableCell>{booking.type}</TableCell>
                            <TableCell>{booking.date}</TableCell>
                            <TableCell>{booking.time}</TableCell>
                            <TableCell>{booking.amount} ₽</TableCell>
                            <TableCell>
                              {booking.status === "confirmed" ? (
                                <Badge className="bg-green-100 text-green-800">
                                  Подтверждена
                                </Badge>
                              ) : (
                                <Badge className="bg-yellow-100 text-yellow-800">
                                  Ожидает
                                </Badge>
                              )}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </div>
              </TabsContent>

              {/* Clients */}
              <TabsContent value="clients">
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="relative flex-1 max-w-md">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <Input placeholder="Поиск клиентов..." className="pl-10" />
                    </div>
                  </div>

                  <div className="border rounded-lg overflow-hidden">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Клиент</TableHead>
                          <TableHead>Email</TableHead>
                          <TableHead>Телефон</TableHead>
                          <TableHead>Тренировок</TableHead>
                          <TableHead>Последний визит</TableHead>
                          <TableHead>Статус</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {clients.map((client) => (
                          <TableRow key={client.id}>
                            <TableCell>
                              <div className="flex items-center gap-3">
                                <Avatar className="w-8 h-8">
                                  <AvatarFallback className="bg-blue-600 text-white text-xs">
                                    {client.name.split(" ").map((n) => n[0]).join("")}
                                  </AvatarFallback>
                                </Avatar>
                                <span className="font-medium">{client.name}</span>
                              </div>
                            </TableCell>
                            <TableCell>{client.email}</TableCell>
                            <TableCell>{client.phone}</TableCell>
                            <TableCell>{client.sessions}</TableCell>
                            <TableCell>{client.lastVisit}</TableCell>
                            <TableCell>
                              <Badge className="bg-green-100 text-green-800">
                                Активен
                              </Badge>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </div>
              </TabsContent>

              {/* Trainers */}
              <TabsContent value="trainers">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {trainers.map((trainer) => (
                    <Card key={trainer.id}>
                      <CardContent className="pt-6">
                        <div className="flex items-start gap-4">
                          <Avatar className="w-14 h-14">
                            <AvatarFallback className="bg-blue-600 text-white">
                              {trainer.name.split(" ").map((n) => n[0]).join("")}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <h3 className="font-semibold text-lg mb-1">
                              {trainer.name}
                            </h3>
                            <p className="text-sm text-gray-600 mb-3">
                              {trainer.specialization}
                            </p>
                            <div className="grid grid-cols-3 gap-4 text-sm">
                              <div>
                                <p className="text-gray-600">Клиентов</p>
                                <p className="font-semibold">{trainer.clients}</p>
                              </div>
                              <div>
                                <p className="text-gray-600">Сегодня</p>
                                <p className="font-semibold">
                                  {trainer.sessionsToday} занятий
                                </p>
                              </div>
                              <div>
                                <p className="text-gray-600">Рейтинг</p>
                                <p className="font-semibold">⭐ {trainer.rating}</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
