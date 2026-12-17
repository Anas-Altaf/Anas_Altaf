'use client';

import React from 'react';
import Link from 'next/link';
import { ChevronRight, House as Home } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  className?: string;
}

export function Breadcrumbs({ items, className = '' }: BreadcrumbsProps) {
  return (
    <nav
      aria-label="Breadcrumb"
      className={`flex items-center space-x-2 text-sm text-muted-foreground ${className}`}
      itemScope
      itemType="https://schema.org/BreadcrumbList"
    >
      <ol className="flex items-center space-x-2">
        <li itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
          <Link
            href="/"
            className="flex items-center hover:text-foreground transition-colors"
            itemProp="item"
          >
            <Home className="h-4 w-4" />
            <span className="sr-only" itemProp="name">Home</span>
          </Link>
          <meta itemProp="position" content="1" />
        </li>

        {items.map((item, index) => (
          <React.Fragment key={index}>
            <ChevronRight className="h-4 w-4" />
            <li itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
              {item.href ? (
                <Link
                  href={item.href}
                  className="hover:text-foreground transition-colors"
                  itemProp="item"
                >
                  <span itemProp="name">{item.label}</span>
                </Link>
              ) : (
                <span className="text-foreground font-medium" itemProp="name">
                  {item.label}
                </span>
              )}
              <meta itemProp="position" content={(index + 2).toString()} />
            </li>
          </React.Fragment>
        ))}
      </ol>
    </nav>
  );
}

// Hook for generating breadcrumbs based on pathname
export function useBreadcrumbs(pathname: string): BreadcrumbItem[] {
  const pathSegments = pathname.split('/').filter(Boolean);

  const breadcrumbs: BreadcrumbItem[] = [];

  let currentPath = '';
  pathSegments.forEach((segment, index) => {
    currentPath += `/${segment}`;
    const isLast = index === pathSegments.length - 1;

    // Convert slug to readable label
    let label = segment
      .replace(/-/g, ' ')
      .replace(/\b\w/g, l => l.toUpperCase());

    // Custom labels for specific routes
    switch (segment) {
      case 'projects':
        label = 'Projects';
        break;
      case 'about':
        label = 'About';
        break;
      case 'contact':
        label = 'Contact';
        break;
      case 'services':
        label = 'Services';
        break;
    }

    if (!isLast) {
      breadcrumbs.push({
        label,
        href: currentPath,
      });
    } else {
      breadcrumbs.push({
        label,
      });
    }
  });

  return breadcrumbs;
}