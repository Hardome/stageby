import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@shared/ui/accordion';

export function AccordionDemo() {
  return (
    <Accordion className="w-full">
      <AccordionItem value="details">
        <AccordionTrigger>Условия приёмки</AccordionTrigger>
        <AccordionContent>Проверить все пункты чек-листа.</AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
