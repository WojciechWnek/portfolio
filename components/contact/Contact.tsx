import { ContactForm } from "./ContactForm";
import CopyEmail from "./CopyEmail";
import { Card, CardContent } from "../ui/card";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Button } from "@/components/ui/button";
import IconLink from "@/components/ui/icon-link";
import { CONTACT } from "@/data/contact";
import { SOCIAL } from "@/data/social";

const Contact = () => {
  return (
    <section id="contact" className="py-20 md:py-32">
      <div className="container-page">
        <h2 className="display text-section">{CONTACT.title}</h2>
        <div className="mt-10 grid gap-x-10 gap-y-12 lg:grid-cols-12">
          <div className="flex flex-col gap-8 lg:col-span-5">
            <p className="max-w-[60ch] text-lg leading-relaxed">{CONTACT.description}</p>
            <div className="flex flex-col items-start gap-3">
              <p className="font-medium">Prefer email?</p>
              <CopyEmail />
            </div>
            <div className="flex flex-col items-start gap-3">
              <p className="font-medium">Social</p>
              <div className="flex gap-4">
                {SOCIAL.map(({ icon: Icon, label, link }) => (
                  <Tooltip key={label}>
                    <TooltipTrigger asChild>
                      <Button
                        size="icon"
                        variant="toggle"
                        className="transition-opacity hover:opacity-70"
                      >
                        <IconLink label={label} link={link}>
                          <Icon className="h-4 w-4 sm:h-5 sm:w-5 lg:h-6 lg:w-6" />
                        </IconLink>
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>{label}</p>
                    </TooltipContent>
                  </Tooltip>
                ))}
              </div>
            </div>
          </div>
          <Card className="shadow-none lg:col-span-7">
            <CardContent>
              <ContactForm />
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Contact;
