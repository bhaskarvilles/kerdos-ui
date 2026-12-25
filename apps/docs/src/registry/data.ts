import type { ComponentDoc } from './types'

const className = {
  name: 'className',
  type: 'string',
  description: 'Additional classes merged with the defaults using cn().',
}

export const data: ComponentDoc[] = [
  {
    slug: 'form',
    title: 'Form',
    description: 'Accessible form fields with validation, built on react-hook-form.',
    category: 'Components',
    primitive: { name: 'React Hook Form', href: 'https://react-hook-form.com' },
    isNew: true,
    examples: [
      { name: 'form-demo' },
      { name: 'form-fields', title: 'Many field types', description: 'Select, radio group, date picker, textarea, switch and checkbox all work as form fields.' },
    ],
    usage: {
      import: `import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@kerdosui/react'`,
      code: `const form = useForm<Values>({ resolver: zodResolver(schema) })

<Form {...form}>
  <form onSubmit={form.handleSubmit(onSubmit)}>
    <FormField
      control={form.control}
      name="username"
      render={({ field }) => (
        <FormItem>
          <FormLabel>Username</FormLabel>
          <FormControl>
            <Input {...field} />
          </FormControl>
          <FormDescription>Your public name.</FormDescription>
          <FormMessage />
        </FormItem>
      )}
    />
    <Button type="submit">Submit</Button>
  </form>
</Form>`,
    },
    api: [
      { name: 'Form', description: 'React Hook Form\'s FormProvider. Spread the object returned by useForm onto it.', props: [] },
      { name: 'FormField', props: [
        { name: 'control', type: 'Control', description: 'From useForm().' },
        { name: 'name', type: 'string', description: 'Path of the value in the form data.' },
        { name: 'render', type: '({ field, fieldState }) => ReactElement', description: 'Renders the field. Spread field onto your input.' },
      ] },
      { name: 'FormControl', description: 'Wraps the input. Sets id, aria-describedby and aria-invalid on it.', props: [] },
      { name: 'FormMessage', description: 'Shows the field error, or its children when there is none. Announced with role="alert".', props: [] },
    ],
    accessibility: [
      'FormLabel points at the input with htmlFor, and FormControl links the description and error with aria-describedby.',
      'Invalid inputs get aria-invalid="true" and the label turns red.',
      'The examples validate with Zod through @hookform/resolvers. Install them with react-hook-form, zod and @hookform/resolvers, or use React Hook Form\'s built-in rules.',
      'Use useFormField() inside FormField and FormItem to build your own field parts.',
    ],
  },
  {
    slug: 'data-table',
    title: 'Data Table',
    description: 'A table with sorting, filtering, pagination, row selection and column visibility, built on TanStack Table.',
    category: 'Components',
    primitive: { name: 'TanStack Table', href: 'https://tanstack.com/table/v8' },
    isNew: true,
    examples: [
      { name: 'data-table-demo' },
      { name: 'data-table-rows', title: 'Row actions and custom cells', description: 'Cells can render anything: badges, menus, formatted values.' },
      { name: 'data-table-server', title: 'Server-side', description: 'Pass the server prop and keep paging, sorting and filter state yourself. Fetch the current page whenever the state changes. This demo fakes the request with a 400 ms delay.' },
    ],
    usage: {
      import: `import { DataTable, DataTableColumnHeader, createSelectColumn, type ColumnDef } from '@kerdosui/react'`,
      code: `const columns: ColumnDef<Payment>[] = [
  createSelectColumn<Payment>(),
  {
    accessorKey: 'email',
    header: ({ column }) => <DataTableColumnHeader column={column} title="Email" />,
  },
  { accessorKey: 'amount', header: 'Amount' },
]

<DataTable columns={columns} data={payments} filterColumn="email" />`,
    },
    api: [
      { name: 'DataTable', props: [
        { name: 'columns', type: 'ColumnDef<TData>[]', description: 'Column definitions from TanStack Table.' },
        { name: 'data', type: 'TData[]', description: 'The rows. Sorting, filtering and paging happen in the browser.' },
        { name: 'filterColumn', type: 'string', description: 'Column id the search box filters. Hidden when omitted.' },
        { name: 'pageSize', type: 'number', default: '10', description: 'Rows per page at the start.' },
        { name: 'pageSizeOptions', type: 'number[]', default: '[10, 20, 50]', description: 'Choices in the rows per page menu.' },
        { name: 'columnToggle', type: 'boolean', default: 'true', description: 'Show the Columns menu.' },
        { name: 'getRowId', type: '(row, index) => string', description: 'Stable id per row. Set it so selection follows rows when data changes.' },
        { name: 'onSelectionChange', type: '(rows: TData[]) => void', description: 'Called with the selected rows.' },
        { name: 'toolbar', type: 'ReactNode', description: 'Extra controls next to the search box.' },
        { name: 'emptyMessage', type: 'ReactNode', default: '"No results."', description: 'Shown when no rows match.' },
        { name: 'caption', type: 'string', description: 'Accessible name for the table.' },
        { name: 'server', type: 'DataTableServerOptions', description: 'Switches to server-side mode. See the next table.' },
      ] },
      { name: 'DataTableServerOptions', description: 'With this set, `data` is just the current page and the table never sorts, filters or pages it locally.', props: [
        { name: 'state', type: '{ pageIndex, pageSize, sorting, filter }', description: 'Current paging, sorting and filter text. You own it, usually in useState.' },
        { name: 'onStateChange', type: '(state) => void', description: 'Called with the next state when the user pages, sorts, changes page size or filters. Sorting, page size and filter changes return to the first page.' },
        { name: 'rowCount', type: 'number', description: 'Total rows across all pages after filtering. Used for the page count.' },
        { name: 'loading', type: 'boolean', default: 'false', description: 'Dims the table and sets aria-busy while a request is in flight.' },
        { name: 'debounceMs', type: 'number', default: '300', description: 'Wait after typing before reporting the filter.' },
      ] },
      { name: 'DataTableColumnHeader', props: [
        { name: 'column', type: 'Column', description: 'The column from the header render function.' },
        { name: 'title', type: 'string', description: 'Header text.' },
      ] },
    ],
    keyboard: [
      { keys: 'Tab', description: 'Moves between sort buttons, checkboxes and pagination controls.' },
      { keys: 'Space / Enter', description: 'Sorts the column, toggles a checkbox or changes the page.' },
    ],
    accessibility: [
      'Sorted headers set aria-sort. Sort buttons say which column they sort and its current direction.',
      'The selection summary is a polite live region, so changes are announced.',
      'Without the server prop, sorting, filtering and paging run in the browser. With it, the table reports changes and you fetch the page. Guard against out-of-order responses, as the example does.',
      'In server mode, row selection is kept per row id across pages (set getRowId), but onSelectionChange only receives the selected rows on the current page.',
      'Virtualization for very long single pages is not built in. For that, use TanStack Table with a virtualizer and the Table parts.',
    ],
  },
  {
    slug: 'calendar',
    title: 'Calendar',
    description: 'A date grid for picking a day, several days or a range, built on react-day-picker.',
    category: 'Components',
    primitive: { name: 'React Day Picker', href: 'https://daypicker.dev' },
    isNew: true,
    examples: [
      { name: 'calendar-demo' },
      { name: 'calendar-range', title: 'Range', description: 'mode="range" with two months.' },
    ],
    usage: {
      import: `import { Calendar } from '@kerdosui/react'`,
      code: `const [date, setDate] = React.useState<Date | undefined>(new Date())

<Calendar mode="single" selected={date} onSelect={setDate} />`,
    },
    api: [
      { name: 'Calendar', description: 'Accepts every react-day-picker prop.', props: [
        { name: 'mode', type: '"single" | "multiple" | "range"', description: 'Selection style.' },
        { name: 'selected', type: 'Date | Date[] | DateRange', description: 'Selected value. The calendar is controlled: keep it in state and update it from onSelect.' },
        { name: 'onSelect', type: '(value) => void', description: 'Called when the selection changes.' },
        { name: 'disabled', type: 'Matcher | Matcher[]', description: 'Dates that cannot be picked, such as { before: new Date() } or { dayOfWeek: [0, 6] }.' },
        { name: 'numberOfMonths', type: 'number', default: '1', description: 'Months shown side by side.' },
        { name: 'locale', type: 'Locale', description: 'A date-fns locale for month and day names.' },
        { name: 'showOutsideDays', type: 'boolean', default: 'true', description: 'Show days from neighbouring months.' },
      ] },
    ],
    keyboard: [
      { keys: 'ArrowLeft / ArrowRight', description: 'Moves one day.' },
      { keys: 'ArrowUp / ArrowDown', description: 'Moves one week.' },
      { keys: 'PageUp / PageDown', description: 'Moves one month. With Shift, one year.' },
      { keys: 'Home / End', description: 'Moves to the start or end of the week.' },
      { keys: 'Enter / Space', description: 'Selects the focused day.' },
    ],
    accessibility: ['Each day button has a full date label such as "March 14th, 2026", and the grid is navigable by keyboard.'],
  },
  {
    slug: 'date-picker',
    title: 'Date Picker',
    description: 'A button that opens a calendar in a popover and shows the chosen date.',
    category: 'Components',
    isNew: true,
    examples: [
      { name: 'date-picker-demo' },
      { name: 'date-picker-limits', title: 'Limits', description: 'Block dates with calendarProps.disabled. This one allows weekdays within 30 days.' },
    ],
    usage: {
      import: `import { DatePicker } from '@kerdosui/react'`,
      code: `const [date, setDate] = React.useState<Date | undefined>()

<DatePicker value={date} onValueChange={setDate} placeholder="Pick a date" />`,
    },
    api: [
      { name: 'DatePicker', props: [
        { name: 'value / defaultValue', type: 'Date', description: 'Controlled or initial date.' },
        { name: 'onValueChange', type: '(date: Date | undefined) => void', description: 'Called when a date is picked.' },
        { name: 'placeholder', type: 'string', default: '"Pick a date"', description: 'Shown when empty.' },
        { name: 'formatDate', type: '(date: Date) => string', description: 'Custom text. Defaults to a long localized date.' },
        { name: 'calendarProps', type: 'CalendarProps', description: 'Passed to the Calendar, for example disabled or locale.' },
        { name: 'disabled', type: 'boolean', default: 'false', description: 'Disable the button.' },
        { name: 'id', type: 'string', description: 'Id for the button so a Label can point to it.' },
      ] },
    ],
    keyboard: [
      { keys: 'Space / Enter', description: 'Opens the calendar from the button.' },
      { keys: 'Escape', description: 'Closes the calendar and returns focus to the button.' },
    ],
    accessibility: ['Give the button a visible Label (with htmlFor and id) or an aria-label so its purpose is announced.'],
  },
  {
    slug: 'stepper',
    title: 'Stepper',
    description: 'A progress indicator for multi-step flows such as sign up or checkout.',
    category: 'Components',
    isNew: true,
    examples: [
      { name: 'stepper-demo' },
      { name: 'stepper-vertical', title: 'Vertical' },
    ],
    usage: {
      import: `import { Stepper } from '@kerdosui/react'`,
      code: `<Stepper
  current={1}
  steps={[
    { title: 'Account' },
    { title: 'Profile' },
    { title: 'Review' },
  ]}
/>`,
    },
    api: [
      { name: 'Stepper', props: [
        { name: 'steps', type: '{ title: string; description?: string; error?: boolean }[]', description: 'The steps in order.' },
        { name: 'current', type: 'number', description: 'Index of the current step, from 0. Earlier steps show as complete.' },
        { name: 'orientation', type: '"horizontal" | "vertical"', default: '"horizontal"', description: 'Layout direction.' },
        { name: 'onStepClick', type: '(index: number) => void', description: 'Makes steps clickable. Without it they are plain text.' },
        { name: 'isStepClickable', type: '(index: number) => boolean', description: 'Which steps can be clicked. Defaults to current and earlier.' },
      ] },
    ],
    accessibility: [
      'An ordered list labelled "Progress". The current step has aria-current="step".',
      'Each step announces whether it is completed, current or not started, and whether it has an error.',
      'Stepper only shows progress. Render the step content yourself and move current when it is done.',
    ],
  },
  {
    slug: 'timeline',
    title: 'Timeline',
    description: 'A vertical list of events with icons and connecting lines.',
    category: 'Components',
    isNew: true,
    examples: [{ name: 'timeline-demo' }],
    usage: {
      import: `import { Timeline, TimelineItem } from '@kerdosui/react'`,
      code: `<Timeline>
  <TimelineItem icon={<Rocket />} title="Deployed" time="2 min ago" status="success">
    Version 2.1.0 is live.
  </TimelineItem>
  <TimelineItem title="Build passed" time="5 min ago" />
</Timeline>`,
    },
    api: [
      { name: 'TimelineItem', props: [
        { name: 'title', type: 'ReactNode', description: 'What happened.' },
        { name: 'time', type: 'ReactNode', description: 'When it happened.' },
        { name: 'dateTime', type: 'string', description: 'ISO date for the <time> element.' },
        { name: 'icon', type: 'ReactNode', description: 'Icon in the marker. A dot is shown without one.' },
        { name: 'status', type: '"default" | "success" | "warning" | "destructive"', default: '"default"', description: 'Marker color.' },
        className,
      ] },
    ],
    accessibility: ['An ordered list of events. Pass dateTime so the time is machine readable.'],
  },
  {
    slug: 'multi-select',
    title: 'Multi Select',
    description: 'Pick several options from a searchable, groupable list. Choices show as chips.',
    category: 'Components',
    isNew: true,
    examples: [
      { name: 'multi-select-demo' },
      { name: 'multi-select-async', title: 'Async search', description: 'Pass onSearchChange to search on a server. The list is then not filtered locally, so you set options from the response.' },
    ],
    usage: {
      import: `import { MultiSelect } from '@kerdosui/react'`,
      code: `const [value, setValue] = React.useState<string[]>([])

<MultiSelect
  options={[
    { value: 'react', label: 'React', group: 'Libraries' },
    { value: 'next', label: 'Next.js', group: 'Frameworks' },
  ]}
  value={value}
  onValueChange={setValue}
  placeholder="Select technologies"
/>`,
    },
    api: [
      { name: 'MultiSelect', props: [
        { name: 'options', type: '{ value: string; label: string; group?: string; disabled?: boolean }[]', description: 'The choices. Options with the same group are listed under one heading.' },
        { name: 'value / defaultValue', type: 'string[]', description: 'Controlled or initial selection.' },
        { name: 'onValueChange', type: '(value: string[]) => void', description: 'Called with the new selection.' },
        { name: 'placeholder', type: 'string', default: '"Select options"', description: 'Shown when nothing is selected.' },
        { name: 'searchPlaceholder', type: 'string', default: '"Search..."', description: 'Placeholder of the search box.' },
        { name: 'maxCount', type: 'number', default: '3', description: 'Chips shown before the rest collapse into "+N more".' },
        { name: 'clearable', type: 'boolean', default: 'true', description: 'Show a button that clears the selection.' },
        { name: 'onSearchChange', type: '(query: string) => void', description: 'Turns on server-side search: local filtering is off and you update options.' },
        { name: 'loading', type: 'boolean', default: 'false', description: 'Show a loading state in the list.' },
        { name: 'emptyMessage', type: 'string', default: '"No results found."', description: 'Shown when nothing matches.' },
        { name: 'disabled', type: 'boolean', default: 'false', description: 'Disable the control.' },
        { name: 'id', type: 'string', description: 'Id for the trigger so a Label can point to it.' },
      ] },
    ],
    keyboard: [
      { keys: 'Enter / Space / ArrowDown', description: 'Opens the list from the trigger.' },
      { keys: 'ArrowDown / ArrowUp', description: 'Moves between options.' },
      { keys: 'Enter', description: 'Selects or deselects the highlighted option.' },
      { keys: 'Backspace', description: 'In an empty search box, removes the last chip.' },
      { keys: 'Escape', description: 'Closes the list.' },
    ],
    accessibility: [
      'The trigger is a combobox and options report aria-checked. Each chip has its own "Remove ..." button.',
      'Chips keep their labels even if async results no longer include that option.',
      'Give the trigger a visible Label (with id) or an aria-label.',
    ],
  },
  {
    slug: 'file-upload',
    title: 'File Upload',
    description: 'A drag and drop zone with type and size validation, image previews and upload progress.',
    category: 'Components',
    isNew: true,
    examples: [
      { name: 'file-upload-demo' },
      { name: 'file-upload-single', title: 'Single file, no upload', description: 'Without the upload prop it only collects files, and you send them yourself. Control the list with value and onValueChange.' },
    ],
    usage: {
      import: `import { FileUpload } from '@kerdosui/react'`,
      code: `<FileUpload
  multiple
  accept="image/*,.pdf"
  maxSize={5 * 1024 * 1024}
  upload={async (file, { onProgress, signal }) => {
    // send the file, calling onProgress(0..100); throw to mark it failed
  }}
/>`,
    },
    api: [
      { name: 'FileUpload', props: [
        { name: 'accept', type: 'string', description: 'Accepted types like the input accept attribute: "image/*,.pdf".' },
        { name: 'multiple', type: 'boolean', default: 'false', description: 'Allow several files. Otherwise a new file replaces the old one.' },
        { name: 'maxSize', type: 'number', description: 'Largest size per file, in bytes.' },
        { name: 'maxFiles', type: 'number', description: 'Largest number of files in the list.' },
        { name: 'upload', type: '(file, { onProgress, signal }) => Promise<void>', description: 'Uploads one file. Report progress from 0 to 100, and stop when signal aborts. Reject to mark it failed; the user can retry.' },
        { name: 'onFilesAccepted', type: '(files: File[]) => void', description: 'Files that passed validation.' },
        { name: 'onFilesRejected', type: '(rejections) => void', description: 'Files turned away, each with a reason: type, size, count or duplicate.' },
        { name: 'value / onValueChange', type: 'FileItem[]', description: 'Control the list. Each item has id, file, status, progress and previewUrl.' },
        { name: 'label / description', type: 'string', description: 'Text in the drop zone.' },
        { name: 'disabled', type: 'boolean', default: 'false', description: 'Disable the zone.' },
      ] },
    ],
    keyboard: [
      { keys: 'Enter / Space', description: 'Opens the file picker from the drop zone.' },
      { keys: 'Tab', description: 'Moves to the remove and retry buttons of each file.' },
    ],
    accessibility: [
      'The drop zone is a button, so keyboard users can open the picker. Rejection messages are announced politely.',
      'Progress bars have an accessible name with the file name and report their value.',
      'Validation helpers matchesAccept and validateFile are exported if you need the same rules elsewhere. Always validate again on the server.',
    ],
  },
]
