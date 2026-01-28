import { useState, useMemo } from 'react';
import { YARNS, KITS, PATTERNS } from '@/data/yarnQuizDatabase';
import { getProductUrl } from '@/lib/recommendationEngine';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { ExternalLink, Check, X, Search, Download, RefreshCw } from 'lucide-react';

type ProductType = 'yarn' | 'kit' | 'pattern';
type LinkStatus = 'untested' | 'checking' | 'ok' | 'error';

interface AuditItem {
  id: string;
  name: string;
  type: ProductType;
  handle: string;
  url: string;
  status: LinkStatus;
  yarnRange?: string;
}

export default function LinkAudit() {
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState<ProductType | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<LinkStatus | 'all'>('all');
  const [items, setItems] = useState<AuditItem[]>(() => {
    const allItems: AuditItem[] = [];
    
    // Add yarns
    YARNS.forEach(yarn => {
      allItems.push({
        id: yarn.id,
        name: yarn.full_name,
        type: 'yarn',
        handle: yarn.handle,
        url: yarn.url_us || getProductUrl(yarn),
        status: 'untested',
      });
    });
    
    // Add kits (limited to first 100 for performance)
    KITS.slice(0, 100).forEach(kit => {
      allItems.push({
        id: kit.id,
        name: kit.title,
        type: 'kit',
        handle: kit.handle,
        url: kit.url_us || getProductUrl(kit),
        status: 'untested',
        yarnRange: kit.yarn_range,
      });
    });
    
    // Add patterns (limited to first 100 for performance)
    PATTERNS.slice(0, 100).forEach(pattern => {
      allItems.push({
        id: pattern.id,
        name: pattern.title,
        type: 'pattern',
        handle: pattern.handle,
        url: pattern.url_us || getProductUrl(pattern),
        status: 'untested',
        yarnRange: pattern.yarn_range || undefined,
      });
    });
    
    return allItems;
  });

  const filteredItems = useMemo(() => {
    return items.filter(item => {
      const matchesSearch = 
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.handle.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType = typeFilter === 'all' || item.type === typeFilter;
      const matchesStatus = statusFilter === 'all' || item.status === statusFilter;
      return matchesSearch && matchesType && matchesStatus;
    });
  }, [items, searchTerm, typeFilter, statusFilter]);

  const stats = useMemo(() => {
    return {
      total: items.length,
      yarns: items.filter(i => i.type === 'yarn').length,
      kits: items.filter(i => i.type === 'kit').length,
      patterns: items.filter(i => i.type === 'pattern').length,
      untested: items.filter(i => i.status === 'untested').length,
      ok: items.filter(i => i.status === 'ok').length,
      error: items.filter(i => i.status === 'error').length,
    };
  }, [items]);

  const markStatus = (id: string, status: LinkStatus) => {
    setItems(prev => prev.map(item => 
      item.id === id ? { ...item, status } : item
    ));
  };

  const exportBrokenLinks = () => {
    const broken = items.filter(i => i.status === 'error');
    const csv = [
      'Type,Name,Handle,URL',
      ...broken.map(i => `${i.type},"${i.name}",${i.handle},${i.url}`)
    ].join('\n');
    
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'broken-links.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const resetAll = () => {
    setItems(prev => prev.map(item => ({ ...item, status: 'untested' })));
  };

  const getStatusBadge = (status: LinkStatus) => {
    switch (status) {
      case 'ok':
        return <Badge className="bg-green-500">OK</Badge>;
      case 'error':
        return <Badge variant="destructive">404</Badge>;
      case 'checking':
        return <Badge variant="secondary">Checking...</Badge>;
      default:
        return <Badge variant="outline">Untested</Badge>;
    }
  };

  const getTypeBadge = (type: ProductType) => {
    switch (type) {
      case 'yarn':
        return <Badge className="bg-purple-500">Yarn</Badge>;
      case 'kit':
        return <Badge className="bg-blue-500">Kit</Badge>;
      case 'pattern':
        return <Badge className="bg-orange-500">Pattern</Badge>;
    }
  };

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Link Audit Tool</h1>
            <p className="text-muted-foreground mt-1">
              Verify product links work on marymaxim.com / marymaxim.ca
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={resetAll}>
              <RefreshCw className="w-4 h-4 mr-2" />
              Reset All
            </Button>
            <Button onClick={exportBrokenLinks} disabled={stats.error === 0}>
              <Download className="w-4 h-4 mr-2" />
              Export Broken ({stats.error})
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-7 gap-4">
          <div className="bg-card rounded-lg p-4 border">
            <div className="text-2xl font-bold">{stats.total}</div>
            <div className="text-sm text-muted-foreground">Total Links</div>
          </div>
          <div className="bg-card rounded-lg p-4 border">
            <div className="text-2xl font-bold text-purple-500">{stats.yarns}</div>
            <div className="text-sm text-muted-foreground">Yarns</div>
          </div>
          <div className="bg-card rounded-lg p-4 border">
            <div className="text-2xl font-bold text-blue-500">{stats.kits}</div>
            <div className="text-sm text-muted-foreground">Kits</div>
          </div>
          <div className="bg-card rounded-lg p-4 border">
            <div className="text-2xl font-bold text-orange-500">{stats.patterns}</div>
            <div className="text-sm text-muted-foreground">Patterns</div>
          </div>
          <div className="bg-card rounded-lg p-4 border">
            <div className="text-2xl font-bold">{stats.untested}</div>
            <div className="text-sm text-muted-foreground">Untested</div>
          </div>
          <div className="bg-card rounded-lg p-4 border">
            <div className="text-2xl font-bold text-green-500">{stats.ok}</div>
            <div className="text-sm text-muted-foreground">OK</div>
          </div>
          <div className="bg-card rounded-lg p-4 border">
            <div className="text-2xl font-bold text-red-500">{stats.error}</div>
            <div className="text-sm text-muted-foreground">Broken</div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-4">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search by name or handle..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9"
            />
          </div>
          <div className="flex gap-2">
            <Button 
              variant={typeFilter === 'all' ? 'default' : 'outline'} 
              size="sm"
              onClick={() => setTypeFilter('all')}
            >
              All Types
            </Button>
            <Button 
              variant={typeFilter === 'yarn' ? 'default' : 'outline'} 
              size="sm"
              onClick={() => setTypeFilter('yarn')}
            >
              Yarns
            </Button>
            <Button 
              variant={typeFilter === 'kit' ? 'default' : 'outline'} 
              size="sm"
              onClick={() => setTypeFilter('kit')}
            >
              Kits
            </Button>
            <Button 
              variant={typeFilter === 'pattern' ? 'default' : 'outline'} 
              size="sm"
              onClick={() => setTypeFilter('pattern')}
            >
              Patterns
            </Button>
          </div>
          <div className="flex gap-2">
            <Button 
              variant={statusFilter === 'all' ? 'default' : 'outline'} 
              size="sm"
              onClick={() => setStatusFilter('all')}
            >
              All Status
            </Button>
            <Button 
              variant={statusFilter === 'untested' ? 'default' : 'outline'} 
              size="sm"
              onClick={() => setStatusFilter('untested')}
            >
              Untested
            </Button>
            <Button 
              variant={statusFilter === 'error' ? 'default' : 'outline'} 
              size="sm"
              onClick={() => setStatusFilter('error')}
            >
              Broken
            </Button>
          </div>
        </div>

        {/* Table */}
        <div className="border rounded-lg">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-24">Type</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Handle</TableHead>
                <TableHead className="w-32">Status</TableHead>
                <TableHead className="w-48">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredItems.map((item) => (
                <TableRow key={item.id}>
                  <TableCell>{getTypeBadge(item.type)}</TableCell>
                  <TableCell>
                    <div className="font-medium">{item.name}</div>
                    {item.yarnRange && (
                      <div className="text-xs text-muted-foreground">
                        Uses: {item.yarnRange}
                      </div>
                    )}
                  </TableCell>
                  <TableCell>
                    <code className="text-xs bg-muted px-2 py-1 rounded">
                      {item.handle}
                    </code>
                  </TableCell>
                  <TableCell>{getStatusBadge(item.status)}</TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        asChild
                      >
                        <a href={item.url} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="text-green-600 hover:text-green-700"
                        onClick={() => markStatus(item.id, 'ok')}
                      >
                        <Check className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="text-red-600 hover:text-red-700"
                        onClick={() => markStatus(item.id, 'error')}
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        <div className="text-sm text-muted-foreground text-center">
          Showing {filteredItems.length} of {items.length} items • 
          Click the external link icon to open each product, then mark as OK or Broken
        </div>
      </div>
    </div>
  );
}
