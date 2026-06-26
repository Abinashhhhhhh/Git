import * as React from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import type { Product } from '@/constants';

interface ProductAccordionProps {
  product: Product;
  className?: string;
}

export function ProductAccordion({ product, className }: ProductAccordionProps) {
  return (
    <Accordion type="single" collapsible defaultValue="description" className={`w-full ${className}`}>
      {/* Description */}
      <AccordionItem value="description">
        <AccordionTrigger className="font-serif text-base font-semibold text-foreground hover:no-underline">
          Product Description
        </AccordionTrigger>
        <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
          <p>{product.description}</p>
          <p className="mt-2 font-medium text-foreground">
            Our items are handmade individually. Slight variations in size and detail can occur, giving each amigurumi its unique character and charm!
          </p>
        </AccordionContent>
      </AccordionItem>

      {/* Materials */}
      <AccordionItem value="materials">
        <AccordionTrigger className="font-serif text-base font-semibold text-foreground hover:no-underline">
          Materials & Details
        </AccordionTrigger>
        <AccordionContent className="text-sm leading-relaxed text-muted-foreground space-y-2">
          <p>
            <strong>Yarn:</strong> {product.material}. We source only premium-quality, high-durability yarn that is soft to the touch and safe for direct skin contact.
          </p>
          <p>
            <strong>Stuffing:</strong> Premium hypoallergenic polyester fiber fill. Resilient against squeezing and keeps its shape well over time.
          </p>
          <p>
            <strong>Eyes:</strong> Sturdy plastic safety eyes securely locked in place with internal plastic washers.
          </p>
        </AccordionContent>
      </AccordionItem>

      {/* Care Instructions */}
      <AccordionItem value="care">
        <AccordionTrigger className="font-serif text-base font-semibold text-foreground hover:no-underline">
          Care & Cleaning
        </AccordionTrigger>
        <AccordionContent className="text-sm leading-relaxed text-muted-foreground space-y-2">
          <p>Handcrafted items require gentle handling. Follow these care steps:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Hand wash gently in cool water with mild wool/delicate detergent.</li>
            <li>Do not scrub or wring out to prevent stretching or piling of yarn.</li>
            <li>Press out excess water between clean, dry towels.</li>
            <li>Reshape the plushie while damp and lay it flat to air dry.</li>
            <li>Do not bleach, iron, or tumble dry.</li>
          </ul>
        </AccordionContent>
      </AccordionItem>

      {/* Shipping Details */}
      <AccordionItem value="shipping">
        <AccordionTrigger className="font-serif text-base font-semibold text-foreground hover:no-underline">
          Shipping & Delivery
        </AccordionTrigger>
        <AccordionContent className="text-sm leading-relaxed text-muted-foreground space-y-2">
          <p>
            <strong>Processing Time:</strong> Standard items ship out within 2–3 business days. Custom orders (like couple sets) can take 5–10 business days depending on order queue.
          </p>
          <p>
            <strong>Delivery:</strong> We offer tracked standard shipping. Shipping cost is {product.shippingCost === 0 ? 'FREE' : `$${product.shippingCost.toFixed(2)}`}. Expected transit is {product.estimatedDelivery}.
          </p>
          <p>
            <strong>Packaging:</strong> Stuffed items are neatly wrapped in protective paper and shipped in heavy-duty cardboard boxes to ensure safe arrival.
          </p>
        </AccordionContent>
      </AccordionItem>

      {/* Returns Policy */}
      <AccordionItem value="returns">
        <AccordionTrigger className="font-serif text-base font-semibold text-foreground hover:no-underline">
          Returns & Replacements
        </AccordionTrigger>
        <AccordionContent className="text-sm leading-relaxed text-muted-foreground space-y-2">
          <p>
            <strong>Return window:</strong> {product.returnPolicy.includes('Custom') ? 'Please note: customized amigurumis are made to order and cannot be returned.' : 'We stand by our craft. If you are not completely satisfied, you can initiate a return within 30 days of receiving the item.'}
          </p>
          <p>
            <strong>Replacement:</strong> If an item arrives damaged or containing faults, please contact us immediately with photos, and we will happily stitch you a free replacement.
          </p>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
