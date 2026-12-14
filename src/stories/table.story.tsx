import * as React from "react";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
  type TableCellVisualState,
  type TableSize,
} from "../components/ui/table";
import { DataTable, type DataTableColumn } from "../components/ui/data-table";
import { Avatar } from "../components/ui/avatar";
import { Badge } from "../components/ui/badge";
import { Button, IconButton } from "../components/ui/button";
import { Checkbox } from "../components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../components/ui/menu";
import {
  ChevronDownIcon,
  DownloadIcon,
  FileIcon,
  MoreHorizontalIcon,
  SettingsIcon,
  TrashIcon,
} from "../components/ui/icons";
import type { Story } from "../playground/types";

interface PaymentRow extends Record<string, unknown> {
  id: string;
  orderNo: string;
  merchant: string;
  email: string;
  status: "승인완료" | "정산대기" | "취소됨" | "보류";
  method: string;
  amount: number;
  createdAt: string;
}

const SAMPLE_PAYMENTS: PaymentRow[] = [
  {
    id: "pay-1",
    orderNo: "PV-2026-0891",
    merchant: "페이버스 스토어",
    email: "billing@payverse.io",
    status: "승인완료",
    method: "신용카드",
    amount: 245000,
    createdAt: "2026-12-01 14:22",
  },
  {
    id: "pay-2",
    orderNo: "PV-2026-0892",
    merchant: "어반 로스터리",
    email: "ops@urbanroast.kr",
    status: "정산대기",
    method: "계좌이체",
    amount: 1280000,
    createdAt: "2026-12-01 13:50",
  },
  {
    id: "pay-3",
    orderNo: "PV-2026-0893",
    merchant: "스튜디오 모노",
    email: "finance@studiomono.co",
    status: "승인완료",
    method: "간편결제",
    amount: 89000,
    createdAt: "2026-12-01 12:15",
  },
  {
    id: "pay-4",
    orderNo: "PV-2026-0894",
    merchant: "노드랩스 코리아",
    email: "admin@nodelabs.kr",
    status: "취소됨",
    method: "신용카드",
    amount: 450000,
    createdAt: "2026-12-01 11:04",
  },
  {
    id: "pay-5",
    orderNo: "PV-2026-0895",
    merchant: "그린마켓 온라인",
    email: "pay@greenmarket.kr",
    status: "보류",
    method: "가상계좌",
    amount: 3120000,
    createdAt: "2026-12-01 10:42",
  },
  {
    id: "pay-6",
    orderNo: "PV-2026-0896",
    merchant: "클라우드독스",
    email: "accounts@clouddocs.io",
    status: "승인완료",
    method: "신용카드",
    amount: 670000,
    createdAt: "2026-11-30 19:30",
  },
  {
    id: "pay-7",
    orderNo: "PV-2026-0897",
    merchant: "리빙하우스",
    email: "settlement@livinghouse.kr",
    status: "정산대기",
    method: "간편결제",
    amount: 195000,
    createdAt: "2026-11-30 17:18",
  },
];

const STATUS_BADGE_MAP: Record<
  PaymentRow["status"],
  "primary" | "secondary" | "outline" | "destructive"
> = {
  승인완료: "primary",
  정산대기: "secondary",
  보류: "outline",
  취소됨: "destructive",
};

function InteractiveDataTableDemo({
  selectable,
  searchable,
  paginated,
  bordered,
  size,
  loading,
  dir,
}: {
  selectable: boolean;
  searchable: boolean;
  paginated: boolean;
  bordered: boolean;
  size: TableSize;
  loading: boolean;
  dir: "ltr" | "rtl";
}) {
  const [selectedIds, setSelectedIds] = React.useState<string[]>(["pay-1"]);
  const [lastAction, setLastAction] = React.useState<string | null>(null);

  const columns: DataTableColumn<PaymentRow>[] = [
    {
      id: "orderNo",
      header: "주문번호",
      accessorKey: "orderNo",
      sortable: true,
      cell: (row) => (
        <span className="font-mono text-xs font-medium text-foreground">
          {row.orderNo}
        </span>
      ),
    },
    {
      id: "merchant",
      header: "가맹점",
      accessorKey: "merchant",
      sortable: true,
      descriptionFn: (row) => row.email,
    },
    {
      id: "status",
      header: "상태",
      accessorKey: "status",
      sortable: true,
      cell: (row) => (
        <Badge variant={STATUS_BADGE_MAP[row.status]}>{row.status}</Badge>
      ),
    },
    {
      id: "method",
      header: "결제수단",
      accessorKey: "method",
      sortable: true,
    },
    {
      id: "amount",
      header: "결제금액",
      accessorKey: "amount",
      sortable: true,
      align: "end",
      cell: (row) => (
        <span className="font-mono font-medium text-foreground">
          ₩{row.amount.toLocaleString("ko-KR")}
        </span>
      ),
    },
    {
      id: "actions",
      header: "",
      align: "end",
      width: "48px",
      cell: (row) => (
        <DropdownMenu dir={dir}>
          <DropdownMenuTrigger asChild>
            <IconButton
              variant="ghost"
              size="sm"
              aria-label={`${row.orderNo} 행 더보기`}
              icon={<MoreHorizontalIcon size={16} />}
            />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem
              onSelect={() => setLastAction(`${row.orderNo} 상세 보기`)}
            >
              결제 상세 보기
            </DropdownMenuItem>
            <DropdownMenuItem
              onSelect={() => setLastAction(`${row.orderNo} 주문번호 복사`)}
            >
              주문번호 복사
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              variant="destructive"
              onSelect={() => setLastAction(`${row.orderNo} 결제 취소 요청`)}
            >
              결제 취소
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ),
    },
  ];

  return (
    <div className="flex w-full max-w-4xl flex-col gap-xs p-xs">
      <DataTable
        dir={dir}
        data={SAMPLE_PAYMENTS}
        columns={columns}
        bordered={bordered}
        size={size}
        selectable={selectable}
        selectedIds={selectedIds}
        onSelectedIdsChange={setSelectedIds}
        searchable={searchable}
        searchPlaceholder="가맹점, 주문번호, 결제수단 검색..."
        paginated={paginated}
        pageSize={5}
        loading={loading}
        toolbarActions={
          <Button variant="outline" size="sm" className="gap-xs">
            <DownloadIcon size={14} />
            CSV 내보내기
          </Button>
        }
      />
      {lastAction && (
        <p className="px-2xs text-xs text-muted-foreground">
          최근 실행된 행 액션: <strong className="text-foreground">{lastAction}</strong>
        </p>
      )}
    </div>
  );
}

const VISUAL_STATES: { state: TableCellVisualState; label: string }[] = [
  { state: "default", label: "Default" },
  { state: "hover", label: "Hover" },
  { state: "active", label: "Active" },
];

const BASIC_INVOICES = [
  { invoice: "INV-001", status: "결제완료", method: "법인카드", amount: "₩250,000" },
  { invoice: "INV-002", status: "대기중", method: "계좌이체", amount: "₩150,000" },
  { invoice: "INV-003", status: "결제완료", method: "간편결제", amount: "₩350,000" },
  { invoice: "INV-004", status: "미결제", method: "신용카드", amount: "₩450,000" },
];

const ACTION_PRODUCTS = [
  { id: "p-1", name: "Payverse Enterprise API", price: "₩490,000 / 월", status: "활성" },
  { id: "p-2", name: "실시간 정산 웹훅 애드온", price: "₩120,000 / 월", status: "활성" },
  { id: "p-3", name: "글로벌 멀티통화 모듈", price: "₩290,000 / 월", status: "검토중" },
];

const RTL_INVOICES = [
  { invoice: "INV001", status: "مدفوعة", method: "بطاقة ائتمان", amount: "$250.00" },
  { invoice: "INV002", status: "قيد الانتظار", method: "PayPal", amount: "$150.00" },
  { invoice: "INV003", status: "غير مدفوعة", method: "تحويل بنكي", amount: "$350.00" },
  { invoice: "INV004", status: "مدفوعة", method: "بطاقة ائتمان", amount: "$450.00" },
];

function ActionsTableExample() {
  const [products, setProducts] = React.useState(ACTION_PRODUCTS);

  return (
    <Table bordered>
      <TableHeader>
        <TableRow className="hover:bg-transparent">
          <TableHead>상품명</TableHead>
          <TableHead>상태</TableHead>
          <TableHead align="end">요금</TableHead>
          <TableHead align="end" className="w-[72px]">
            액션
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {products.map((product) => (
          <TableRow key={product.id}>
            <TableCell className="font-medium">{product.name}</TableCell>
            <TableCell>
              <Badge variant={product.status === "활성" ? "primary" : "secondary"}>
                {product.status}
              </Badge>
            </TableCell>
            <TableCell align="end" className="font-mono">
              {product.price}
            </TableCell>
            <TableCell align="end">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <IconButton
                    variant="ghost"
                    size="sm"
                    aria-label={`${product.name} 메뉴 열기`}
                    icon={<MoreHorizontalIcon size={16} />}
                  />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem
                    onSelect={() =>
                      setProducts((prev) =>
                        prev.map((p) =>
                          p.id === product.id
                            ? { ...p, status: p.status === "활성" ? "검토중" : "활성" }
                            : p
                        )
                      )
                    }
                  >
                    상태 전환
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onSelect={() =>
                      setProducts((prev) => [
                        ...prev,
                        {
                          ...product,
                          id: `${product.id}-${Date.now()}`,
                          name: `${product.name} (복사본)`,
                        },
                      ])
                    }
                  >
                    복제
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    variant="destructive"
                    disabled={products.length <= 1}
                    onSelect={() =>
                      setProducts((prev) => prev.filter((p) => p.id !== product.id))
                    }
                  >
                    삭제
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

export const tableStory: Story = {
  name: "Table & Data Table",
  docs: "https://www.figma.com/design/nWWbXWk6UCKXHM28os0NTd/P.V-UI-Kit?node-id=1999-6573",
  controls: [
    { type: "boolean", name: "selectable", label: "행 선택 (checkbox)", default: true },
    { type: "boolean", name: "searchable", label: "검색 필터", default: true },
    { type: "boolean", name: "paginated", label: "페이지네이션", default: true },
    { type: "boolean", name: "bordered", label: "외곽 보더 (bordered)", default: true },
    {
      type: "select",
      name: "size",
      label: "셀 밀도 (Size)",
      options: ["default", "comfortable"],
      default: "default",
    },
    { type: "boolean", name: "loading", label: "로딩 스켈레톤", default: false },
    {
      type: "select",
      name: "dir",
      label: "Direction (LTR / RTL)",
      options: ["ltr", "rtl"],
      default: "ltr",
    },
  ],
  code: (args) => `import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "pv-ui-kit";

export function TableDemo() {
  return (
    <Table${args.bordered ? " bordered" : ""}${args.size === "comfortable" ? ' size="comfortable"' : ""}${args.dir === "rtl" ? ' dir="rtl"' : ""}>
      <TableCaption>최근 정산 인보이스 내역</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead className="w-[100px]">Invoice</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Method</TableHead>
          <TableHead align="end">Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell className="font-medium">INV-001</TableCell>
          <TableCell>결제완료</TableCell>
          <TableCell>신용카드</TableCell>
          <TableCell align="end">₩250,000</TableCell>
        </TableRow>
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell colSpan={3}>합계</TableCell>
          <TableCell align="end">₩1,200,000</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  );
}`,
  render: (args) => (
    <InteractiveDataTableDemo
      selectable={Boolean(args.selectable)}
      searchable={Boolean(args.searchable)}
      paginated={Boolean(args.paginated)}
      bordered={Boolean(args.bordered)}
      size={(args.size as TableSize) ?? "default"}
      loading={Boolean(args.loading)}
      dir={(args.dir as "ltr" | "rtl") ?? "ltr"}
    />
  ),
  gallery: (
    <div className="flex w-full max-w-4xl flex-col gap-xl p-xs">
      {/* 1. 기본 시맨틱 Table + Footer (shadcn table-demo / table-footer) */}
      <section className="flex flex-col gap-sm">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          1. Table & Footer (TableCaption · TableHeader · TableBody · TableFooter)
        </h4>
        <Table bordered>
          <TableCaption>최근 정산 인보이스 내역 (2026년 12월)</TableCaption>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="w-[120px]">인보이스</TableHead>
              <TableHead>상태</TableHead>
              <TableHead>결제수단</TableHead>
              <TableHead align="end">금액</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {BASIC_INVOICES.map((item) => (
              <TableRow key={item.invoice}>
                <TableCell className="font-mono font-medium">
                  {item.invoice}
                </TableCell>
                <TableCell>
                  <Badge
                    variant={
                      item.status === "결제완료"
                        ? "primary"
                        : item.status === "미결제"
                        ? "destructive"
                        : "secondary"
                    }
                  >
                    {item.status}
                  </Badge>
                </TableCell>
                <TableCell>{item.method}</TableCell>
                <TableCell align="end" className="font-mono">
                  {item.amount}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
          <TableFooter>
            <TableRow className="hover:bg-transparent">
              <TableCell colSpan={3}>합계</TableCell>
              <TableCell align="end" className="font-mono font-semibold">
                ₩1,200,000
              </TableCell>
            </TableRow>
          </TableFooter>
        </Table>
      </section>

      {/* 2. Row Actions with DropdownMenu (shadcn table-actions) */}
      <section className="flex flex-col gap-sm">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          2. Row Actions (DropdownMenu + IconButton 조합)
        </h4>
        <ActionsTableExample />
      </section>

      {/* 3. RTL Table (shadcn table-rtl) */}
      <section className="flex flex-col gap-sm">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          3. RTL Table (dir=&quot;rtl&quot; 논리 정렬 자동 반전)
        </h4>
        <Table dir="rtl" bordered>
          <TableCaption>قائمة الفواتير الأخيرة الخاصة بك.</TableCaption>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="w-[100px]">الفاتورة</TableHead>
              <TableHead>الحالة</TableHead>
              <TableHead>طريقة الدفع</TableHead>
              <TableHead align="end">المبلغ</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {RTL_INVOICES.map((item) => (
              <TableRow key={item.invoice}>
                <TableCell className="font-mono font-medium">
                  {item.invoice}
                </TableCell>
                <TableCell>{item.status}</TableCell>
                <TableCell>{item.method}</TableCell>
                <TableCell align="end" className="font-mono">
                  {item.amount}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
          <TableFooter>
            <TableRow className="hover:bg-transparent">
              <TableCell colSpan={3}>الإجمالي</TableCell>
              <TableCell align="end" className="font-mono font-semibold">
                $1,200.00
              </TableCell>
            </TableRow>
          </TableFooter>
        </Table>
      </section>

      {/* 4. Table Header ComponentSet (1999:9215 / 1999:9233) */}
      <section className="flex flex-col gap-sm">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          4. Table Header (1999:9215 — Text / Sortable / Checkbox / Empty × Left / Right × State)
        </h4>
        <Table bordered>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="w-28 text-muted-foreground">Variant</TableHead>
              <TableHead>Left (Default / Hover / Active)</TableHead>
              <TableHead align="right">Right (Default / Hover / Active)</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {VISUAL_STATES.map(({ state, label }) => (
              <TableRow key={`th-text-${state}`} className="hover:bg-transparent">
                <TableCell className="text-xs text-muted-foreground">
                  Text · {label}
                </TableCell>
                <TableHead state={state}>Table heading</TableHead>
                <TableHead align="right" state={state}>
                  Table heading
                </TableHead>
              </TableRow>
            ))}
            {VISUAL_STATES.map(({ state, label }) => (
              <TableRow key={`th-sort-${state}`} className="hover:bg-transparent">
                <TableCell className="text-xs text-muted-foreground">
                  Sortable · {label}
                </TableCell>
                <TableHead sortable state={state}>
                  Table heading
                </TableHead>
                <TableHead sortable align="right" state={state}>
                  Table heading
                </TableHead>
              </TableRow>
            ))}
            {VISUAL_STATES.map(({ state, label }) => (
              <TableRow key={`th-cb-${state}`} className="hover:bg-transparent">
                <TableCell className="text-xs text-muted-foreground">
                  Checkbox · {label}
                </TableCell>
                <TableHead state={state} className="px-xs py-0 leading-none">
                  <Checkbox
                    aria-label={`헤더 체크박스 좌측 ${label}`}
                    checked={state === "active"}
                  />
                </TableHead>
                <TableHead align="right" state={state} className="px-xs py-0 leading-none">
                  <div className="flex justify-end">
                    <Checkbox
                      aria-label={`헤더 체크박스 우측 ${label}`}
                      checked={state === "active"}
                    />
                  </div>
                </TableHead>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </section>

      {/* 5. Table Cell ComponentSet (1999:9349 / 1999:9350) */}
      <section className="flex flex-col gap-sm">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          5. Table Cell (1999:9349 — 1 Line / 2 Lines / Checkbox / Slot × Left / Right × State)
        </h4>
        <Table bordered>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="w-36 text-muted-foreground">Content · State</TableHead>
              <TableHead>Alignment: Left</TableHead>
              <TableHead align="right">Alignment: Right</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {VISUAL_STATES.map(({ state, label }) => (
              <TableRow key={`td-1line-${state}`} className="hover:bg-transparent">
                <TableCell className="text-xs text-muted-foreground">
                  1 Line · {label}
                </TableCell>
                <TableCell state={state}>Table cell</TableCell>
                <TableCell align="right" state={state}>
                  Table cell
                </TableCell>
              </TableRow>
            ))}
            {VISUAL_STATES.map(({ state, label }) => (
              <TableRow key={`td-2line-${state}`} className="hover:bg-transparent">
                <TableCell className="text-xs text-muted-foreground">
                  2 Lines · {label}
                </TableCell>
                <TableCell state={state} description="Table cell">
                  Table cell
                </TableCell>
                <TableCell align="right" state={state} description="Table cell">
                  Table cell
                </TableCell>
              </TableRow>
            ))}
            <TableRow className="hover:bg-transparent">
              <TableCell className="text-xs text-muted-foreground">
                Slot · Default
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-2xs">
                  <Badge variant="secondary">Label</Badge>
                  <Badge variant="outline">Label</Badge>
                </div>
              </TableCell>
              <TableCell align="right">
                <div className="inline-flex items-center gap-3xs">
                  <IconButton
                    variant="ghost"
                    size="xs"
                    aria-label="문서"
                    icon={<FileIcon size={14} />}
                  />
                  <IconButton
                    variant="ghost"
                    size="xs"
                    aria-label="삭제"
                    icon={<TrashIcon size={14} />}
                  />
                  <IconButton
                    variant="ghost"
                    size="xs"
                    aria-label="설정"
                    icon={<SettingsIcon size={14} />}
                  />
                </div>
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </section>

      {/* 6. Figma Data Table Examples (1999:9149) */}
      <section className="flex flex-col gap-md">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          6. Figma Data Table Examples (Action Icons / Badges / Member Roster)
        </h4>

        {/* Example A: Action Icons */}
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="w-2xl px-xs py-0 leading-none">
                <Checkbox aria-label="예제 A 전체 선택" />
              </TableHead>
              <TableHead>Table heading</TableHead>
              <TableHead>Table heading</TableHead>
              <TableHead sortable state="hover">
                Table heading
              </TableHead>
              <TableHead align="right" />
            </TableRow>
          </TableHeader>
          <TableBody>
            {[0, 1].map((idx) => (
              <TableRow key={`ex-a-${idx}`}>
                <TableCell className="w-2xl px-xs py-0 leading-none">
                  <Checkbox aria-label={`예제 A 행 ${idx + 1}`} />
                </TableCell>
                <TableCell>Table cell</TableCell>
                <TableCell>Table cell</TableCell>
                <TableCell>Table cell</TableCell>
                <TableCell align="right">
                  <div className="inline-flex items-center gap-3xs">
                    <IconButton
                      variant="ghost"
                      size="xs"
                      aria-label={`행 ${idx + 1} 문서`}
                      icon={<FileIcon size={14} />}
                    />
                    <IconButton
                      variant="ghost"
                      size="xs"
                      aria-label={`행 ${idx + 1} 삭제`}
                      icon={<TrashIcon size={14} />}
                    />
                    <IconButton
                      variant="ghost"
                      size="xs"
                      aria-label={`행 ${idx + 1} 설정`}
                      icon={<SettingsIcon size={14} />}
                    />
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        {/* Example B: Badges + Selected Row + More */}
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="w-2xl px-xs py-0 leading-none">
                <Checkbox aria-label="예제 B 전체 선택" />
              </TableHead>
              <TableHead>Table heading</TableHead>
              <TableHead sortable>Table heading</TableHead>
              <TableHead sortable>Table heading</TableHead>
              <TableHead>Table heading</TableHead>
              <TableHead align="right" />
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow selected>
              <TableCell className="w-2xl px-xs py-0 leading-none">
                <Checkbox aria-label="예제 B 행 1" checked />
              </TableCell>
              <TableCell>Table cell</TableCell>
              <TableCell>Table cell</TableCell>
              <TableCell>Table cell</TableCell>
              <TableCell>
                <div className="flex items-center gap-2xs">
                  <Badge variant="secondary">Label</Badge>
                  <Badge variant="secondary">Label</Badge>
                </div>
              </TableCell>
              <TableCell align="right">
                <IconButton
                  variant="ghost"
                  size="sm"
                  aria-label="예제 B 행 1 더보기"
                  icon={<MoreHorizontalIcon size={16} />}
                />
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="w-2xl px-xs py-0 leading-none">
                <Checkbox aria-label="예제 B 행 2" />
              </TableCell>
              <TableCell>Table cell</TableCell>
              <TableCell>Table cell</TableCell>
              <TableCell>Table cell</TableCell>
              <TableCell>
                <div className="flex items-center gap-2xs">
                  <Badge variant="secondary">Label</Badge>
                  <Badge
                    variant="secondary"
                    rightIcon={<ChevronDownIcon size={12} />}
                  >
                    Label
                  </Badge>
                  <Badge variant="secondary">Label</Badge>
                </div>
              </TableCell>
              <TableCell align="right">
                <IconButton
                  variant="ghost"
                  size="sm"
                  aria-label="예제 B 행 2 더보기"
                  icon={<MoreHorizontalIcon size={16} />}
                />
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>

        {/* Example C: Member Avatar + Count + Amount + Edit/Delete */}
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="w-2xl px-xs py-0 leading-none">
                <Checkbox aria-label="멤버 전체 선택" />
              </TableHead>
              <TableHead>Member</TableHead>
              <TableHead align="right">Count</TableHead>
              <TableHead align="right">Amount</TableHead>
              <TableHead align="right">Amount</TableHead>
              <TableHead align="right" />
            </TableRow>
          </TableHeader>
          <TableBody>
            {[0, 1, 2].map((idx) => (
              <TableRow key={`member-${idx}`}>
                <TableCell className="w-2xl px-xs py-0 leading-none">
                  <Checkbox aria-label={`멤버 ${idx + 1}`} />
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-xs">
                    <Avatar size="sm" fallback="CN" />
                    <span className="text-sm text-foreground">Name</span>
                  </div>
                </TableCell>
                <TableCell align="right">1</TableCell>
                <TableCell align="right">€0,00</TableCell>
                <TableCell align="right">€0,00</TableCell>
                <TableCell align="right">
                  <div className="inline-flex items-center gap-2xs">
                    <Button variant="outline" size="xs" className="gap-3xs">
                      <SettingsIcon size={12} />
                      Edit
                    </Button>
                    <Button variant="outline" size="xs" className="gap-3xs">
                      <TrashIcon size={12} />
                      Delete
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </section>

      {/* Comfortable Size 비교 (Figma Table Cell Size=Comfortable 44px) */}
      <section className="flex flex-col gap-sm">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Table Cell Size — Comfortable (py-sm · 44px, Node 1999:9349)
        </h4>
        <Table bordered size="comfortable">
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead>인보이스</TableHead>
              <TableHead>상태</TableHead>
              <TableHead>결제 수단</TableHead>
              <TableHead align="end">금액</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {BASIC_INVOICES.slice(0, 3).map((item) => (
              <TableRow key={`comfortable-${item.invoice}`}>
                <TableCell className="font-medium">{item.invoice}</TableCell>
                <TableCell>{item.status}</TableCell>
                <TableCell>{item.method}</TableCell>
                <TableCell align="end">{item.amount}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </section>
    </div>
  ),
};
