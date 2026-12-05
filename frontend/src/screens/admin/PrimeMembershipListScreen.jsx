
import React from 'react';
import { Table, Button, Row, Col, Alert } from 'react-bootstrap';
import { toast } from 'react-toastify';
import Loader from '../../components/Loader';
import Message from '../../components/Message';

import {
  useGetAllPrimeMembershipsQuery,
  useUpdatePrimeMembershipMutation,
  useDeletePrimeMembershipMutation,
} from '../../slices/primeMembershipApiSlice';

const PrimeMembershipListScreen = () => {
  const {
    data: memberships,
    isLoading,
    error,
    refetch,
  } = useGetAllPrimeMembershipsQuery();

  const [updateMembership, { isLoading: updating }] =
    useUpdatePrimeMembershipMutation();

  const [deleteMembership, { isLoading: deleting }] =
    useDeletePrimeMembershipMutation();

  const updateHandler = async (id, status) => {
    try {
      await updateMembership({ id, status }).unwrap();
      toast.success(`Membership ${status} successfully`);
      refetch();
    } catch (err) {
      toast.error(err?.data?.message || 'Could not update membership');
    }
  };

  const deleteHandler = async (id) => {
    if (window.confirm('Are you sure you want to delete this membership?')) {
      try {
        await deleteMembership(id).unwrap();
        toast.success('Membership deleted');
        refetch();
      } catch (err) {
        toast.error(err?.data?.message || 'Could not delete membership');
      }
    }
  };

  if (isLoading) return <Loader />;

  if (error) {
    return (
      <Message variant='danger'>
        {error?.data?.message || 'Could not load Prime memberships'}
      </Message>
    );
  }

  return (
    <>
      <Row className='align-items-center'>
        <Col>
          <h1>Prime Membership Management</h1>
        </Col>
      </Row>

      <Alert variant='info'>
        Review customer requests and manage their Prime membership status.
      </Alert>

      {memberships.length === 0 ? (
        <Message>No Prime membership requests found.</Message>
      ) : (
        <Table striped bordered hover responsive className='table-sm'>
          <thead>
            <tr>
              <th>CUSTOMER</th>
              <th>EMAIL</th>
              <th>REQUEST MESSAGE</th>
              <th>STATUS</th>
              <th>REQUESTED</th>
              <th>ACTIONS</th>
            </tr>
          </thead>

          <tbody>
            {memberships.map((membership) => (
              <tr key={membership._id}>
                <td>{membership.user?.name || 'Unknown'}</td>
                <td>{membership.user?.email || 'N/A'}</td>
                <td>{membership.requestMessage || 'No message'}</td>
                <td className='text-capitalize'>{membership.status}</td>
                <td>
                  {membership.requestedAt
                    ? new Date(membership.requestedAt).toLocaleDateString()
                    : 'N/A'}
                </td>
                <td>
                  {membership.status !== 'active' && (
                    <Button
                      size='sm'
                      variant='success'
                      className='me-2 mb-1'
                      disabled={updating}
                      onClick={() =>
                        updateHandler(membership._id, 'active')
                      }
                    >
                      Activate
                    </Button>
                  )}

                  {membership.status !== 'rejected' && (
                    <Button
                      size='sm'
                      variant='warning'
                      className='me-2 mb-1'
                      disabled={updating}
                      onClick={() =>
                        updateHandler(membership._id, 'rejected')
                      }
                    >
                      Reject
                    </Button>
                  )}

                  {membership.status !== 'suspended' &&
                    membership.status === 'active' && (
                      <Button
                        size='sm'
                        variant='secondary'
                        className='me-2 mb-1'
                        disabled={updating}
                        onClick={() =>
                          updateHandler(membership._id, 'suspended')
                        }
                      >
                        Suspend
                      </Button>
                    )}

                  <Button
                    size='sm'
                    variant='danger'
                    className='mb-1'
                    disabled={deleting}
                    onClick={() => deleteHandler(membership._id)}
                  >
                    Delete
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </>
  );
};

export default PrimeMembershipListScreen;
