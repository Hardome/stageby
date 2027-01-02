import { Tabs, TabsContent, TabsList, TabsTrigger } from '@shared/ui/tabs';

export function TabsDemo() {
  return (
    <Tabs defaultValue="work">
      <TabsList>
        <TabsTrigger value="work">Работы</TabsTrigger>
        <TabsTrigger value="cost">Смета</TabsTrigger>
      </TabsList>
      <TabsContent value="work">Покраска стен</TabsContent>
      <TabsContent value="cost">18 000 ₽</TabsContent>
    </Tabs>
  );
}
