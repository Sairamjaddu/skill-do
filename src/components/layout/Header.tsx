import { Link, NavLink } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, ChevronDown } from "lucide-react";

import { courses } from "@/data/courses";

const phone = "+91 98765 43210";

export const Header = () => {
  const navLinkCls = ({ isActive }: { isActive: boolean }) =>
    isActive ? "text-primary" : "text-foreground/80 hover:text-foreground";

  const PoliciesMenu = () => (
    <DropdownMenu>
      
      <DropdownMenuContent align="start" className="z-50">
        <DropdownMenuItem asChild>
          <NavLink to="/policies/terms" className="w-full">Terms & Conditions</NavLink>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <NavLink to="/policies/privacy" className="w-full">Privacy Policy</NavLink>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <NavLink to="/policies/cancellation" className="w-full">Course Cancellation Policy</NavLink>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <NavLink to="/policies/refund" className="w-full">Fees Refund Policy</NavLink>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );

  const CoursesMenu = () => (
    <DropdownMenu>
      <DropdownMenuTrigger className="inline-flex items-center gap-1 text-sm font-medium focus:outline-none">
        Courses <ChevronDown className="h-4 w-4" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="z-50 max-h-[70vh] overflow-auto">
        {courses.map((c) => (
          <DropdownMenuItem key={c.slug} asChild>
            <NavLink to={`/courses/${c.slug}`} className="w-full">{c.title}</NavLink>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );

  const DesktopNav = () => (
    <nav className="hidden md:flex items-center gap-6">
      <CoursesMenu />
      <NavLink to="/about" className={navLinkCls}>About Us</NavLink>
      <NavLink to="/contact" className={navLinkCls}>Contact</NavLink>
      <NavLink to="/admission" className={navLinkCls}>Enqire Now</NavLink>
      <PoliciesMenu />
    </nav>
  );

  const MobileNav = () => (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" size="icon" aria-label="Open Menu">
          <Menu className="h-5 w-5" />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-72">
        <div className="mt-8 flex flex-col gap-4">
          <span className="text-sm text-muted-foreground">Menu</span>
          <CoursesMenu />
          <NavLink to="/about" className={navLinkCls}>About Us</NavLink>
          <NavLink to="/contact" className={navLinkCls}>Contact</NavLink>
          <NavLink to="/admission" className={navLinkCls}>Enqire Now</NavLink>
          <PoliciesMenu />
        </div>
      </SheetContent>
    </Sheet>
  );

  return (
    <header className="sticky top-0 z-40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
      <div className="container mx-auto flex items-center justify-between py-3 px-4">
        <Link to="/" className="flex items-center gap-3" aria-label="Skills DO">
          <span className="font-display text-xl md:text-2xl font-bold tracking-tight text-brand">Skills DO</span>
        </Link>

        <DesktopNav />

        <div className="flex items-center gap-3">
          <a href={`tel:${phone.replace(/\s/g, '')}`} className="hidden sm:block text-sm text-foreground/70 hover:text-foreground">
            {phone}
          </a>
          <NavLink to="/admission">
            <Button>{"Enquire Now"}</Button>
          </NavLink>
          <div className="md:hidden">
            <MobileNav />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
