import { useRequests, useSubmitRequest, useApproveRequest, useRejectRequest, useFulfillRequest } from '../api/hooks'
import { RequestState, RequestType } from '../types'
import { useState } from 'react'
import { Box, Button, Chip, FormControl, InputLabel, MenuItem, Paper, Select, Stack, Table, TableBody, TableCell, TableHead, TableRow, Typography } from '@mui/material'

const StateColor: Record<RequestState, 'default'|'primary'|'success'|'warning'|'error'| 'info'> = {
  Draft: 'default', Submitted: 'info', Approved: 'success', Rejected: 'error', Fulfilled: 'primary', Closed: 'default'
}

export default function RequestsListPage(){
  const [state, setState] = useState<RequestState | ''>('')
  const [type, setType] = useState<RequestType | ''>('')
  const { data } = useRequests(state||undefined, type||undefined)
  const doSubmit = useSubmitRequest()
  const doApprove = useApproveRequest()
  const doReject = useRejectRequest()
  const doFulfill = useFulfillRequest()

  return (
    <Stack spacing={2}>
      <Typography variant='h5'>Danh sách Yêu cầu</Typography>
      <Box display='flex' gap={2}>
        <FormControl size='small'>
          <InputLabel>Trạng thái</InputLabel>
          <Select value={state} label='Trạng thái' onChange={e=> setState(e.target.value as any)} sx={{minWidth:160}}>
            <MenuItem value=''>-- Tất cả --</MenuItem>
            {(['Draft','Submitted','Approved','Rejected','Fulfilled','Closed'] as RequestState[]).map(s => <MenuItem key={s} value={s}>{s}</MenuItem>)}
          </Select>
        </FormControl>
        <FormControl size='small'>
          <InputLabel>Loại</InputLabel>
          <Select value={type} label='Loại' onChange={e=> setType(e.target.value as any)} sx={{minWidth:220}}>
            <MenuItem value=''>-- Tất cả --</MenuItem>
            {(['NewEmployee','OfficeEmployee','Visitor','ChangeRequest'] as RequestType[]).map(t => <MenuItem key={t} value={t}>{t}</MenuItem>)}
          </Select>
        </FormControl>
      </Box>

      <Paper>
        <Table size='small'>
          <TableHead>
            <TableRow>
              <TableCell>Request No</TableCell>
              <TableCell>Loại</TableCell>
              <TableCell>Phòng</TableCell>
              <TableCell>Trạng thái</TableCell>
              <TableCell>Thao tác</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {(data||[]).map(r => (
              <TableRow key={r.requestId}>
                <TableCell>{r.requestNo}</TableCell>
                <TableCell>{r.requestType}</TableCell>
                <TableCell>{r.dept}</TableCell>
                <TableCell><Chip size='small' color={StateColor[r.currentState]} label={r.currentState} /></TableCell>
                <TableCell>
                  <Stack direction='row' spacing={1}>
                    {r.currentState==='Draft' && <Button size='small' onClick={()=>doSubmit.mutate(r.requestId)}>Submit</Button>}
                    {r.currentState==='Submitted' && <>
                      <Button size='small' onClick={()=>doApprove.mutate(r.requestId)}>Approve</Button>
                      <Button size='small' color='error' onClick={()=>doReject.mutate(r.requestId)}>Reject</Button>
                    </>}
                    {r.currentState==='Approved' && <Button size='small' onClick={()=>doFulfill.mutate(r.requestId)}>Fulfill</Button>}
                  </Stack>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>
    </Stack>
  )
}
